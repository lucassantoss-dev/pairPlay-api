import {
  FindStreamingCatalogInput,
  StreamingCatalogGateway,
  StreamingSearchResult
} from "../gateways/StreamingCatalogGateway";

export class SearchStreamingAvailabilityUseCase {
  constructor(
    private readonly streamingCatalogGateway: StreamingCatalogGateway
  ) {}

  async execute(input: FindStreamingCatalogInput): Promise<StreamingSearchResult[]> {
    return this.streamingCatalogGateway.findCatalog(input);
  }
}
