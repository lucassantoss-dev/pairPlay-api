"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const AppError_1 = require("../../../application/errors/AppError");
const errorHandler = (error, _req, res, _next) => {
    if (error instanceof AppError_1.AppError) {
        console.error("[APP_ERROR]", error.message);
        return res.status(error.statusCode).json({ message: error.message });
    }
    console.error("[UNHANDLED_ERROR]", error);
    return res.status(500).json({ message: "Erro interno do servidor." });
};
exports.errorHandler = errorHandler;
