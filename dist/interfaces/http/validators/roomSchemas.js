"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.joinRoomSchema = exports.createRoomSchema = void 0;
const zod_1 = require("zod");
exports.createRoomSchema = zod_1.z.object({
    title: zod_1.z.string().min(2),
    streamingId: zod_1.z.string().min(1),
    provider: zod_1.z.string().min(2),
    visibility: zod_1.z.enum(["private", "public"]).optional()
});
exports.joinRoomSchema = zod_1.z.object({
    inviteCode: zod_1.z.string().min(4)
});
