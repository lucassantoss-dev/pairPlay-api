import { Schema, model } from "mongoose";

interface RoomMemberDocument {
  roomId: string;
  userId: string;
  role: "owner" | "member";
  joinedAt: Date;
}

const roomMemberSchema = new Schema<RoomMemberDocument>(
  {
    roomId: { type: String, required: true, index: true },
    userId: { type: String, required: true, index: true },
    role: { type: String, required: true, enum: ["owner", "member"] },
    joinedAt: { type: Date, required: true }
  },
  {
    versionKey: false
  }
);

roomMemberSchema.index({ roomId: 1, userId: 1 }, { unique: true });

export const RoomMemberModel = model<RoomMemberDocument>(
  "RoomMember",
  roomMemberSchema
);
