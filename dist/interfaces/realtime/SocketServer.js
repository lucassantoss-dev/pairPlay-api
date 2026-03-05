"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.initializeSocketServer = void 0;
const socket_io_1 = require("socket.io");
const initializeSocketServer = (server, tokenService) => {
    const io = new socket_io_1.Server(server, {
        cors: {
            origin: true,
            credentials: true
        }
    });
    io.use((socket, next) => {
        const tokenFromAuth = typeof socket.handshake.auth.token === "string"
            ? socket.handshake.auth.token
            : null;
        const authorizationHeader = socket.handshake.headers.authorization;
        const tokenFromHeader = typeof authorizationHeader === "string" && authorizationHeader.startsWith("Bearer ")
            ? authorizationHeader.slice(7)
            : null;
        const token = tokenFromAuth ?? tokenFromHeader;
        if (!token) {
            return next(new Error("Token não informado no handshake do socket."));
        }
        try {
            const payload = tokenService.verify(token);
            socket.data.user = {
                id: payload.sub,
                email: payload.email
            };
            return next();
        }
        catch {
            return next(new Error("Token inválido para conexão realtime."));
        }
    });
    io.on("connection", (socket) => {
        socket.on("room:join", ({ roomId }) => {
            socket.join(roomId);
            socket.emit("room:joined", {
                roomId,
                userId: socket.data.user.id
            });
        });
        socket.on("room:sync", (payload) => {
            if (!payload.roomId) {
                return;
            }
            socket.to(payload.roomId).emit("room:sync", {
                ...payload,
                userId: socket.data.user.id,
                sentAt: new Date().toISOString()
            });
        });
    });
    console.log("🔌 Realtime Socket.IO inicializado");
    return io;
};
exports.initializeSocketServer = initializeSocketServer;
