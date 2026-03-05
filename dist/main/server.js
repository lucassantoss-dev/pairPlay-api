"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const http_1 = require("http");
const app_1 = require("./app");
const env_1 = require("./config/env");
const database_1 = require("./config/database");
const SocketServer_1 = require("../interfaces/realtime/SocketServer");
const bootstrap = async () => {
    await (0, database_1.connectDatabase)(env_1.env.mongodbUri);
    const httpServer = (0, http_1.createServer)(app_1.app);
    (0, SocketServer_1.initializeSocketServer)(httpServer, app_1.controllers.tokenService);
    httpServer.listen(env_1.env.port, () => {
        console.log(`🚀 API rodando em http://localhost:${env_1.env.port}`);
        console.log(`📚 Docs em http://localhost:${env_1.env.port}/docs`);
        console.log(`🛰️ Realtime em ws://localhost:${env_1.env.port}`);
    });
};
void bootstrap().catch((error) => {
    console.error("❌ Erro ao inicializar API:", error);
    process.exit(1);
});
