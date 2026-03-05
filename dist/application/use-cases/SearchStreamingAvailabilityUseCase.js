"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SearchStreamingAvailabilityUseCase = void 0;
class SearchStreamingAvailabilityUseCase {
    streamingCatalogGateway;
    constructor(streamingCatalogGateway) {
        this.streamingCatalogGateway = streamingCatalogGateway;
    }
    async execute(input) {
        return this.streamingCatalogGateway.findCatalog(input);
    }
}
exports.SearchStreamingAvailabilityUseCase = SearchStreamingAvailabilityUseCase;
