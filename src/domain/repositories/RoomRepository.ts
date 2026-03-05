import { Room } from "../entities/Room";
import { RoomMember } from "../entities/RoomMember";

export interface RoomRepository {
  create(room: Room): Promise<void>;
  findById(id: string): Promise<Room | null>;
  findByInviteCode(inviteCode: string): Promise<Room | null>;
  findByUserId(userId: string): Promise<Room[]>;
  addMember(member: RoomMember): Promise<void>;
  isMember(roomId: string, userId: string): Promise<boolean>;
}
