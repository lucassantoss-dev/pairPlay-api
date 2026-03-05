"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.controllers = exports.app = void 0;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const yamljs_1 = __importDefault(require("yamljs"));
const routes_1 = require("../interfaces/http/routes");
const errorHandler_1 = require("../interfaces/http/middlewares/errorHandler");
const requestLogger_1 = require("../interfaces/http/middlewares/requestLogger");
const makeControllers_1 = require("./factories/makeControllers");
const env_1 = require("./config/env");
const openApiDocument = yamljs_1.default.load("src/interfaces/http/docs/openapi.yaml");
exports.app = (0, express_1.default)();
exports.app.use((0, helmet_1.default)());
exports.app.use((0, cors_1.default)());
exports.app.use(express_1.default.json());
exports.app.use(requestLogger_1.requestLogger);
const controllers = (0, makeControllers_1.makeControllers)({
    jwtSecret: env_1.env.jwtSecret,
    tmdbApiKey: env_1.env.tmdbApiKey,
    tmdbAccessToken: env_1.env.tmdbAccessToken,
    tmdbBaseUrl: env_1.env.tmdbBaseUrl
});
exports.controllers = controllers;
const routes = (0, routes_1.buildRoutes)(controllers);
exports.app.use("/api", routes);
exports.app.use(routes);
exports.app.use("/docs", swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(openApiDocument));
exports.app.use(errorHandler_1.errorHandler);
