import { Room } from "../../../domain/entities/Room";
import { RoomMember } from "../../../domain/entities/RoomMember";
import { RoomRepository } from "../../../domain/repositories/RoomRepository";
import { RoomModel } from "./models/RoomModel";
import { RoomMemberModel } from "./models/RoomMemberModel";

export class MongoRoomRepository implements RoomRepository {
  async create(room: Room): Promise<void> {
    await RoomModel.create({
      id: room.id,
      name: room.name,
      title: room.title,
      streamingId: room.streamingId,
      provider: room.provider,
      ownerId: room.ownerId,
      inviteCode: room.inviteCode,
      visibility: room.visibility,
      createdAt: room.createdAt
    });
  }

  async findById(id: string): Promise<Room | null> {
    const document = await RoomModel.findOne({ id }).lean();
    if (!document) {
      return null;
    }

    return new Room({
      id: document.id,
      name: document.name,
      title: document.title,
      streamingId: document.streamingId,
      provider: document.provider,
      ownerId: document.ownerId,
      inviteCode: document.inviteCode,
      visibility: document.visibility,
      createdAt: document.createdAt
    });
  }

  async findByInviteCode(inviteCode: string): Promise<Room | null> {
    const document = await RoomModel.findOne({ inviteCode }).lean();
    if (!document) {
      return null;
    }

    return new Room({
      id: document.id,
      name: document.name,
      title: document.title,
      streamingId: document.streamingId,
      provider: document.provider,
      ownerId: document.ownerId,
      inviteCode: document.inviteCode,
      visibility: document.visibility,
      createdAt: document.createdAt
    });
  }

  async findByUserId(userId: string): Promise<Room[]> {
    const memberDocs = await RoomMemberModel.find({ userId }).lean();
    const roomIds = memberDocs.map((member) => member.roomId);
    if (roomIds.length === 0) {
      return [];
    }

    const rooms = await RoomModel.find({ id: { $in: roomIds } }).lean();

    return rooms.map(
      (room) =>
        new Room({
          id: room.id,
          name: room.name,
          title: room.title,
          streamingId: room.streamingId,
          provider: room.provider,
          ownerId: room.ownerId,
          inviteCode: room.inviteCode,
          visibility: room.visibility,
          createdAt: room.createdAt
        })
    );
  }

  async addMember(member: RoomMember): Promise<void> {
    await RoomMemberModel.updateOne(
      { roomId: member.roomId, userId: member.userId },
      {
        $setOnInsert: {
          role: member.role,
          joinedAt: member.joinedAt
        }
      },
      { upsert: true }
    );
  }

  async isMember(roomId: string, userId: string): Promise<boolean> {
    const document = await RoomMemberModel.findOne({ roomId, userId })
      .select({ _id: 1 })
      .lean();

    return Boolean(document);
  }
}
