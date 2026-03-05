"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.TmdbStreamingCatalogGateway = void 0;
const axios_1 = __importStar(require("axios"));
const AppError_1 = require("../../../application/errors/AppError");
class TmdbStreamingCatalogGateway {
    api;
    providerMap = {
        netflix: 8,
        amazon: 9,
        "prime-video": 9,
        prime: 9,
        disney: 337,
        "disney-plus": 337,
        youtube: 192
    };
    constructor(credentials, baseUrl) {
        const apiKey = credentials.apiKey?.trim();
        const accessToken = credentials.accessToken?.trim();
        if (!apiKey && !accessToken) {
            throw new Error("Configure TMDB_API_KEY ou TMDB_ACCESS_TOKEN para usar a integração de streaming.");
        }
        this.api = axios_1.default.create({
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
    async findCatalog(input) {
        const normalizedProvider = input.provider.trim().toLowerCase();
        const providerId = this.providerMap[normalizedProvider];
        if (!providerId) {
            throw new AppError_1.AppError("Provider inválido. Use: netflix, amazon, youtube ou disney.", 400);
        }
        try {
            if (input.title) {
                return this.searchByTitleAndProvider(input.title, providerId, normalizedProvider, input.country);
            }
            return this.discoverByProvider(providerId, normalizedProvider, input.country);
        }
        catch (error) {
            this.handleTmdbError(error);
        }
    }
    async discoverByProvider(providerId, providerSlug, country) {
        const [moviesResponse, tvResponse] = await Promise.all([
            this.api.get("/discover/movie", {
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
            this.api.get("/discover/tv", {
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
            ...moviesResponse.data.results.map((item) => this.toStreamingResult(item, providerSlug, "movie")),
            ...tvResponse.data.results.map((item) => this.toStreamingResult(item, providerSlug, "tv"))
        ];
        const deduped = new Map();
        for (const item of merged) {
            deduped.set(`${item.contentType}:${item.id}`, item);
        }
        return Array.from(deduped.values()).slice(0, 20);
    }
    async searchByTitleAndProvider(title, providerId, providerSlug, country) {
        const [movieSearchResponse, tvSearchResponse] = await Promise.all([
            this.api.get("/search/movie", {
                params: {
                    query: title,
                    include_adult: false,
                    language: "pt-BR"
                }
            }),
            this.api.get("/search/tv", {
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
                .map((item) => ({ item, mediaType: "movie" })),
            ...tvSearchResponse.data.results
                .slice(0, 10)
                .map((item) => ({ item, mediaType: "tv" }))
        ];
        const mapped = await Promise.all(candidates.map(async ({ item, mediaType }) => {
            const providerResponse = await this.api.get(`/${mediaType}/${item.id}/watch/providers`);
            const countryResult = providerResponse.data.results[country] ?? {};
            const providers = this.mapProviderNames(countryResult);
            const hasSelectedProvider = providers.some((provider) => provider.providerId === providerId);
            if (!hasSelectedProvider) {
                return null;
            }
            const providerSlugs = providers.map((provider) => this.providerNameToSlug(provider.providerName));
            return {
                id: item.id,
                tmdbId: item.id,
                title: item.title ?? item.name ?? "Sem título",
                overview: item.overview,
                poster: this.toPosterUrl(item.poster_path),
                contentType: mediaType,
                providers: providerSlugs.length > 0 ? providerSlugs : [providerSlug],
                availableOn: providerSlugs.length > 0 ? providerSlugs : [providerSlug]
            };
        }));
        return mapped.filter((item) => item !== null);
    }
    toStreamingResult(item, providerSlug, mediaType) {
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
    providerNameToSlug(providerName) {
        return providerName
            .trim()
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, "");
    }
    mapProviderNames(countryResult) {
        const categories = [
            "flatrate",
            "rent",
            "buy"
        ];
        const providers = new Map();
        for (const category of categories) {
            const list = countryResult[category];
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
    toPosterUrl(path) {
        if (!path) {
            return null;
        }
        return `https://image.tmdb.org/t/p/w500${path}`;
    }
    handleTmdbError(error) {
        if (error instanceof axios_1.AxiosError) {
            const status = error.response?.status;
            const message = error.response?.data
                ?.status_message ?? "Erro de integração com TMDB.";
            if (status === 401) {
                throw new AppError_1.AppError("Credenciais TMDB inválidas. Configure TMDB_API_KEY ou TMDB_ACCESS_TOKEN válidos.", 502);
            }
            if (status === 429) {
                throw new AppError_1.AppError("TMDB rate limit excedido. Tente novamente em instantes.", 429);
            }
            throw new AppError_1.AppError(`Falha ao consultar TMDB: ${message}`, 502);
        }
        throw new AppError_1.AppError("Erro inesperado na integração com TMDB.", 502);
    }
}
exports.TmdbStreamingCatalogGateway = TmdbStreamingCatalogGateway;
