"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InMemoryRoomRepository = void 0;
class InMemoryRoomRepository {
    rooms = [];
    members = [];
    async create(room) {
        this.rooms.push(room);
    }
    async findById(id) {
        return this.rooms.find((room) => room.id === id) ?? null;
    }
    async findByInviteCode(inviteCode) {
        return this.rooms.find((room) => room.inviteCode === inviteCode) ?? null;
    }
    async findByUserId(userId) {
        const roomIds = new Set(this.members
            .filter((member) => member.userId === userId)
            .map((member) => member.roomId));
        return this.rooms.filter((room) => roomIds.has(room.id));
    }
    async addMember(member) {
        this.members.push(member);
    }
    async isMember(roomId, userId) {
        return this.members.some((member) => member.roomId === roomId && member.userId === userId);
    }
}
exports.InMemoryRoomRepository = InMemoryRoomRepository;
