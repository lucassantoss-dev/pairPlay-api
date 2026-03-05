"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JoinRoomUseCase = void 0;
const AppError_1 = require("../errors/AppError");
const RoomMember_1 = require("../../domain/entities/RoomMember");
class JoinRoomUseCase {
    roomRepository;
    constructor(roomRepository) {
        this.roomRepository = roomRepository;
    }
    async execute(input) {
        const room = await this.roomRepository.findByInviteCode(input.inviteCode.toUpperCase());
        if (!room) {
            throw new AppError_1.AppError("Sala não encontrada.", 404);
        }
        const alreadyMember = await this.roomRepository.isMember(room.id, input.userId);
        if (alreadyMember) {
            return room;
        }
        await this.roomRepository.addMember(new RoomMember_1.RoomMember({
            roomId: room.id,
            userId: input.userId,
            role: "member",
            joinedAt: new Date()
        }));
        return room;
    }
}
exports.JoinRoomUseCase = JoinRoomUseCase;
