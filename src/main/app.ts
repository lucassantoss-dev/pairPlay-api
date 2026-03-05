import express from "express";
import cors from "cors";
import helmet from "helmet";
import swaggerUi from "swagger-ui-express";
import YAML from "yamljs";
import { buildRoutes } from "../interfaces/http/routes";
import { errorHandler } from "../interfaces/http/middlewares/errorHandler";
import { requestLogger } from "../interfaces/http/middlewares/requestLogger";
import { makeControllers } from "./factories/makeControllers";
import { env } from "./config/env";

const openApiDocument = YAML.load("src/interfaces/http/docs/openapi.yaml");

export const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(requestLogger);

const controllers = makeControllers({
  jwtSecret: env.jwtSecret,
  tmdbApiKey: env.tmdbApiKey,
  tmdbAccessToken: env.tmdbAccessToken,
  tmdbBaseUrl: env.tmdbBaseUrl
});
export { controllers };

const routes = buildRoutes(controllers);

app.use("/api", routes);
app.use(routes);
app.use("/docs", swaggerUi.serve, swaggerUi.setup(openApiDocument));

app.use(errorHandler);
