"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateRoomUseCase = void 0;
const uuid_1 = require("uuid");
const Room_1 = require("../../domain/entities/Room");
const RoomMember_1 = require("../../domain/entities/RoomMember");
class CreateRoomUseCase {
    roomRepository;
    constructor(roomRepository) {
        this.roomRepository = roomRepository;
    }
    async execute(input) {
        const room = new Room_1.Room({
            id: (0, uuid_1.v4)(),
            name: input.title,
            title: input.title,
            streamingId: input.streamingId,
            provider: input.provider,
            ownerId: input.ownerId,
            inviteCode: Math.random().toString(36).slice(2, 8).toUpperCase(),
            visibility: input.visibility ?? "private",
            createdAt: new Date()
        });
        await this.roomRepository.create(room);
        await this.roomRepository.addMember(new RoomMember_1.RoomMember({
            roomId: room.id,
            userId: input.ownerId,
            role: "owner",
            joinedAt: new Date()
        }));
        return room;
    }
}
exports.CreateRoomUseCase = CreateRoomUseCase;
