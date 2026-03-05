"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoomMemberModel = void 0;
const mongoose_1 = require("mongoose");
const roomMemberSchema = new mongoose_1.Schema({
    roomId: { type: String, required: true, index: true },
    userId: { type: String, required: true, index: true },
    role: { type: String, required: true, enum: ["owner", "member"] },
    joinedAt: { type: Date, required: true }
}, {
    versionKey: false
});
roomMemberSchema.index({ roomId: 1, userId: 1 }, { unique: true });
exports.RoomMemberModel = (0, mongoose_1.model)("RoomMember", roomMemberSchema);
