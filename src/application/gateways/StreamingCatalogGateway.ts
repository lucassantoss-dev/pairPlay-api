export interface StreamingSearchResult {
  id: number;
  tmdbId: number;
  title: string;
  overview: string;
  poster: string | null;
  contentType?: "movie" | "tv";
  providers: string[];
  availableOn: string[];
}

export interface FindStreamingCatalogInput {
  provider: string;
  title?: string;
  country: string;
}

export interface StreamingCatalogGateway {
  findCatalog(
    input: FindStreamingCatalogInput
  ): Promise<StreamingSearchResult[]>;
}
