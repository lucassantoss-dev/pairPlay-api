import axios, { AxiosError, AxiosInstance } from "axios";
import { AppError } from "../../../application/errors/AppError";
import {
  FindStreamingCatalogInput,
  StreamingCatalogGateway,
  StreamingSearchResult
} from "../../../application/gateways/StreamingCatalogGateway";

interface TmdbMedia {
  id: number;
  title?: string;
  name?: string;
  overview: string;
  poster_path: string | null;
}

export class TmdbStreamingCatalogGateway implements StreamingCatalogGateway {
  private readonly api: AxiosInstance;
  private readonly providerMap: Record<string, number> = {
    netflix: 8,
    amazon: 9,
    "prime-video": 9,
    prime: 9,
    disney: 337,
    "disney-plus": 337,
    youtube: 192
  };

  constructor(
    credentials: { apiKey?: string; accessToken?: string },
    baseUrl: string
  ) {
    const apiKey = credentials.apiKey?.trim();
    const accessToken = credentials.accessToken?.trim();

    if (!apiKey && !accessToken) {
      throw new Error(
        "Configure TMDB_API_KEY ou TMDB_ACCESS_TOKEN para usar a integração de streaming."
      );
    }

    this.api = axios.create({
      baseURL: baseUrl,
      headers: accessToken
        ? {
            Authorization: `Bearer ${accessToken}`
          }
        : undefined,
      params: apiKey
        ? {
            api_key: apiKey
          }
        : undefined
    });
  }

  async findCatalog(input: FindStreamingCatalogInput): Promise<StreamingSearchResult[]> {
    const normalizedProvider = input.provider.trim().toLowerCase();
    const providerId = this.providerMap[normalizedProvider];

    if (!providerId) {
      throw new AppError(
        "Provider inválido. Use: netflix, amazon, youtube ou disney.",
        400
      );
    }

    try {
      if (input.title) {
        return this.searchByTitleAndProvider(
          input.title,
          providerId,
          normalizedProvider,
          input.country
        );
      }

      return this.discoverByProvider(providerId, normalizedProvider, input.country);
    } catch (error) {
      this.handleTmdbError(error);
    }
  }

  private async discoverByProvider(
    providerId: number,
    providerSlug: string,
    country: string
  ): Promise<StreamingSearchResult[]> {
    const [moviesResponse, tvResponse] = await Promise.all([
      this.api.get<{ results: TmdbMedia[] }>("/discover/movie", {
        params: {
          include_adult: false,
          include_video: false,
          language: "pt-BR",
          page: 1,
          sort_by: "popularity.desc",
          watch_region: country,
          watch_monetization_types: "flatrate",
          with_watch_providers: providerId
        }
      }),
      this.api.get<{ results: TmdbMedia[] }>("/discover/tv", {
        params: {
          include_adult: false,
          include_null_first_air_dates: false,
          language: "pt-BR",
          page: 1,
          sort_by: "popularity.desc",
          watch_region: country,
          watch_monetization_types: "flatrate",
          with_watch_providers: providerId
        }
      })
    ]);

    const merged = [
      ...moviesResponse.data.results.map((item) =>
        this.toStreamingResult(item, providerSlug, "movie")
      ),
      ...tvResponse.data.results.map((item) =>
        this.toStreamingResult(item, providerSlug, "tv")
      )
    ];

    const deduped = new Map<string, StreamingSearchResult>();
    for (const item of merged) {
      deduped.set(`${item.contentType}:${item.id}`, item);
    }

    return Array.from(deduped.values()).slice(0, 20);
  }

  private async searchByTitleAndProvider(
    title: string,
    providerId: number,
    providerSlug: string,
    country: string
  ): Promise<StreamingSearchResult[]> {
    const [movieSearchResponse, tvSearchResponse] = await Promise.all([
      this.api.get<{ results: TmdbMedia[] }>("/search/movie", {
        params: {
          query: title,
          include_adult: false,
          language: "pt-BR"
        }
      }),
      this.api.get<{ results: TmdbMedia[] }>("/search/tv", {
        params: {
          query: title,
          include_adult: false,
          language: "pt-BR"
        }
      })
    ]);

    const candidates = [
      ...movieSearchResponse.data.results
        .slice(0, 10)
        .map((item) => ({ item, mediaType: "movie" as const })),
      ...tvSearchResponse.data.results
        .slice(0, 10)
        .map((item) => ({ item, mediaType: "tv" as const }))
    ];

    const mapped = await Promise.all(
      candidates.map(async ({ item, mediaType }) => {
        const providerResponse = await this.api.get<{ results: Record<string, any> }>(
          `/${mediaType}/${item.id}/watch/providers`
        );

        const countryResult = providerResponse.data.results[country] ?? {};
        const providers = this.mapProviderNames(countryResult);
        const hasSelectedProvider = providers.some(
          (provider) => provider.providerId === providerId
        );

        if (!hasSelectedProvider) {
          return null;
        }

        const providerSlugs = providers.map((provider) =>
          this.providerNameToSlug(provider.providerName)
        );

        return {
          id: item.id,
          tmdbId: item.id,
          title: item.title ?? item.name ?? "Sem título",
          overview: item.overview,
          poster: this.toPosterUrl(item.poster_path),
          contentType: mediaType,
          providers: providerSlugs.length > 0 ? providerSlugs : [providerSlug],
          availableOn: providerSlugs.length > 0 ? providerSlugs : [providerSlug]
        } satisfies StreamingSearchResult;
      })
    );

    return mapped.filter(
      (item): item is Exclude<(typeof mapped)[number], null> => item !== null
    );
  }

  private toStreamingResult(
    item: TmdbMedia,
    providerSlug: string,
    mediaType: "movie" | "tv"
  ): StreamingSearchResult {
    return {
      id: item.id,
      tmdbId: item.id,
      title: item.title ?? item.name ?? "Sem título",
      overview: item.overview,
      poster: this.toPosterUrl(item.poster_path),
      contentType: mediaType,
      providers: [providerSlug],
      availableOn: [providerSlug]
    };
  }

  private providerNameToSlug(providerName: string): string {
    return providerName
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  }

  private mapProviderNames(countryResult: Record<string, any>): Array<{
    providerId: number;
    providerName: string;
  }> {
    const categories: Array<"flatrate" | "rent" | "buy"> = [
      "flatrate",
      "rent",
      "buy"
    ];

    const providers = new Map<number, { providerId: number; providerName: string }>();

    for (const category of categories) {
      const list = countryResult[category] as
        | Array<{ provider_id: number; provider_name: string; logo_path: string | null }>
        | undefined;

      if (!list) {
        continue;
      }

      for (const provider of list) {
        providers.set(provider.provider_id, {
          providerId: provider.provider_id,
          providerName: provider.provider_name
        });
      }
    }

    return Array.from(providers.values());
  }

  private toPosterUrl(path: string | null): string | null {
    if (!path) {
      return null;
    }

    return `https://image.tmdb.org/t/p/w500${path}`;
  }

  private handleTmdbError(error: unknown): never {
    if (error instanceof AxiosError) {
      const status = error.response?.status;
      const message =
        (error.response?.data as { status_message?: string } | undefined)
          ?.status_message ?? "Erro de integração com TMDB.";

      if (status === 401) {
        throw new AppError(
          "Credenciais TMDB inválidas. Configure TMDB_API_KEY ou TMDB_ACCESS_TOKEN válidos.",
          502
        );
      }

      if (status === 429) {
        throw new AppError("TMDB rate limit excedido. Tente novamente em instantes.", 429);
      }

      throw new AppError(`Falha ao consultar TMDB: ${message}`, 502);
    }

    throw new AppError("Erro inesperado na integração com TMDB.", 502);
  }
}
