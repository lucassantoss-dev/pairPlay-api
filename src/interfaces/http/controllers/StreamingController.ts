import { Request, Response } from "express";
import { GetStreamingDeeplinkUseCase } from "../../../application/use-cases/GetStreamingDeeplinkUseCase";
import { SearchStreamingAvailabilityUseCase } from "../../../application/use-cases/SearchStreamingAvailabilityUseCase";
import {
  deeplinkStreamingSchema,
  searchStreamingSchema
} from "../validators/streamingSchemas";

export class StreamingController {
  constructor(
    private readonly searchStreamingAvailabilityUseCase: SearchStreamingAvailabilityUseCase,
    private readonly getStreamingDeeplinkUseCase: GetStreamingDeeplinkUseCase
  ) {}

  search = async (req: Request, res: Response) => {
    const query = searchStreamingSchema.parse(req.query);
    const result = await this.searchStreamingAvailabilityUseCase.execute(query);

    return res.status(200).json({ results: result });
  };

  deeplink = async (req: Request, res: Response) => {
    const query = deeplinkStreamingSchema.parse(req.query);
    const result = this.getStreamingDeeplinkUseCase.execute(query);

    return res.status(200).json(result);
  };
}
