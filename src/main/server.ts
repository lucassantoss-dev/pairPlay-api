import { createServer } from "http";
import { app, controllers } from "./app";
import { env } from "./config/env";
import { connectDatabase } from "./config/database";
import { initializeSocketServer } from "../interfaces/realtime/SocketServer";

const bootstrap = async () => {
  await connectDatabase(env.mongodbUri);
  const httpServer = createServer(app);
  initializeSocketServer(httpServer, controllers.tokenService);

  httpServer.listen(env.port, () => {
    console.log(`🚀 API rodando em http://localhost:${env.port}`);
    console.log(`📚 Docs em http://localhost:${env.port}/docs`);
    console.log(`🛰️ Realtime em ws://localhost:${env.port}`);
  });
};

void bootstrap().catch((error) => {
  console.error("❌ Erro ao inicializar API:", error);
  process.exit(1);
});
