import { Schema, model } from "mongoose";

interface RoomDocument {
  id: string;
  name: string;
  title: string;
  streamingId: string;
  provider: string;
  ownerId: string;
  inviteCode: string;
  visibility: "private" | "public";
  createdAt: Date;
}

const roomSchema = new Schema<RoomDocument>(
  {
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    title: { type: String, required: true },
    streamingId: { type: String, required: true },
    provider: { type: String, required: true, index: true },
    ownerId: { type: String, required: true, index: true },
    inviteCode: { type: String, required: true, unique: true, index: true },
    visibility: { type: String, required: true, enum: ["private", "public"] },
    createdAt: { type: Date, required: true }
  },
  {
    versionKey: false
  }
);

export const RoomModel = model<RoomDocument>("Room", roomSchema);
