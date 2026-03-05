"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.env = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const requireEnv = (name, fallback) => {
    const value = process.env[name] ?? fallback;
    if (!value) {
        throw new Error(`Variável de ambiente obrigatória ausente: ${name}`);
    }
    return value;
};
exports.env = {
    port: Number(process.env.PORT ?? 3000),
    jwtSecret: requireEnv("JWT_SECRET", "dev-secret-change-me"),
    mongodbUri: requireEnv("MONGODB_URI"),
    tmdbApiKey: process.env.TMDB_API_KEY,
    tmdbAccessToken: process.env.TMDB_ACCESS_TOKEN,
    tmdbBaseUrl: requireEnv("TMDB_BASE_URL", "https://api.themoviedb.org/3")
};
