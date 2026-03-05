"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deeplinkStreamingSchema = exports.searchStreamingSchema = void 0;
const zod_1 = require("zod");
exports.searchStreamingSchema = zod_1.z.object({
    provider: zod_1.z.string().min(2).transform((value) => value.trim().toLowerCase()),
    title: zod_1.z.string().trim().min(1).optional(),
    country: zod_1.z
        .string()
        .length(2)
        .default("BR")
        .transform((value) => value.toUpperCase())
});
exports.deeplinkStreamingSchema = zod_1.z.object({
    provider: zod_1.z.string().min(2).transform((value) => value.trim().toLowerCase()),
    title: zod_1.z.string().trim().min(1)
});
