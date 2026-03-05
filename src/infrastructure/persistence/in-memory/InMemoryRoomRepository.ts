import { Room } from "../../../domain/entities/Room";
import { RoomMember } from "../../../domain/entities/RoomMember";
import { RoomRepository } from "../../../domain/repositories/RoomRepository";

export class InMemoryRoomRepository implements RoomRepository {
  private rooms: Room[] = [];
  private members: RoomMember[] = [];

  async create(room: Room): Promise<void> {
    this.rooms.push(room);
  }

  async findById(id: string): Promise<Room | null> {
    return this.rooms.find((room) => room.id === id) ?? null;
  }

  async findByInviteCode(inviteCode: string): Promise<Room | null> {
    return this.rooms.find((room) => room.inviteCode === inviteCode) ?? null;
  }

  async findByUserId(userId: string): Promise<Room[]> {
    const roomIds = new Set(
      this.members
        .filter((member) => member.userId === userId)
        .map((member) => member.roomId)
    );

    return this.rooms.filter((room) => roomIds.has(room.id));
  }

  async addMember(member: RoomMember): Promise<void> {
    this.members.push(member);
  }

  async isMember(roomId: string, userId: string): Promise<boolean> {
    return this.members.some(
      (member) => member.roomId === roomId && member.userId === userId
    );
  }
}
