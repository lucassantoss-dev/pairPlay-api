"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StreamingController = void 0;
const streamingSchemas_1 = require("../validators/streamingSchemas");
class StreamingController {
    searchStreamingAvailabilityUseCase;
    getStreamingDeeplinkUseCase;
    constructor(searchStreamingAvailabilityUseCase, getStreamingDeeplinkUseCase) {
        this.searchStreamingAvailabilityUseCase = searchStreamingAvailabilityUseCase;
        this.getStreamingDeeplinkUseCase = getStreamingDeeplinkUseCase;
    }
    search = async (req, res) => {
        const query = streamingSchemas_1.searchStreamingSchema.parse(req.query);
        const result = await this.searchStreamingAvailabilityUseCase.execute(query);
        return res.status(200).json({ results: result });
    };
    deeplink = async (req, res) => {
        const query = streamingSchemas_1.deeplinkStreamingSchema.parse(req.query);
        const result = this.getStreamingDeeplinkUseCase.execute(query);
        return res.status(200).json(result);
    };
}
exports.StreamingController = StreamingController;
