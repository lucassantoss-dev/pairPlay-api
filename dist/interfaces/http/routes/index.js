"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildRoutes = void 0;
const express_1 = require("express");
const authMiddleware_1 = require("../middlewares/authMiddleware");
const buildRoutes = ({ authController, roomController, streamingController, tokenService }) => {
    const router = (0, express_1.Router)();
    router.get("/health", (_req, res) => {
        res.status(200).json({ status: "ok" });
    });
    router.post("/auth/register", authController.register);
    router.post("/auth/login", authController.login);
    router.post("/rooms", (0, authMiddleware_1.authMiddleware)(tokenService), roomController.create);
    router.post("/rooms/join", (0, authMiddleware_1.authMiddleware)(tokenService), roomController.join);
    router.get("/rooms/me", (0, authMiddleware_1.authMiddleware)(tokenService), roomController.listMine);
    router.get("/streaming/search", (0, authMiddleware_1.authMiddleware)(tokenService), streamingController.search);
    router.get("/streaming/deeplink", (0, authMiddleware_1.authMiddleware)(tokenService), streamingController.deeplink);
    return router;
};
exports.buildRoutes = buildRoutes;
