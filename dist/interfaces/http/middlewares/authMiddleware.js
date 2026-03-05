"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = void 0;
const AppError_1 = require("../../../application/errors/AppError");
const authMiddleware = (tokenService) => {
    return (req, _res, next) => {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            throw new AppError_1.AppError("Token não informado.", 401);
        }
        const [, token] = authHeader.split(" ");
        if (!token) {
            throw new AppError_1.AppError("Formato de token inválido.", 401);
        }
        const payload = tokenService.verify(token);
        req.user = {
            id: payload.sub,
            email: payload.email
        };
        next();
    };
};
exports.authMiddleware = authMiddleware;
