"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoomModel = void 0;
const mongoose_1 = require("mongoose");
const roomSchema = new mongoose_1.Schema({
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    title: { type: String, required: true },
    streamingId: { type: String, required: true },
    provider: { type: String, required: true, index: true },
    ownerId: { type: String, required: true, index: true },
    inviteCode: { type: String, required: true, unique: true, index: true },
    visibility: { type: String, required: true, enum: ["private", "public"] },
    createdAt: { type: Date, required: true }
}, {
    versionKey: false
});
exports.RoomModel = (0, mongoose_1.model)("Room", roomSchema);
