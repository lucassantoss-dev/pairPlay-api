import dotenv from "dotenv";

dotenv.config();

const requireEnv = (name: string, fallback?: string): string => {
  const value = process.env[name] ?? fallback;
  if (!value) {
    throw new Error(`Variável de ambiente obrigatória ausente: ${name}`);
  }

  return value;
};

export const env = {
  port: Number(process.env.PORT ?? 3000),
  jwtSecret: requireEnv("JWT_SECRET", "dev-secret-change-me"),
  mongodbUri: requireEnv("MONGODB_URI"),
  tmdbApiKey: process.env.TMDB_API_KEY,
  tmdbAccessToken: process.env.TMDB_ACCESS_TOKEN,
  tmdbBaseUrl: requireEnv("TMDB_BASE_URL", "https://api.themoviedb.org/3")
};
