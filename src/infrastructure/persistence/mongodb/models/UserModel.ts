import { Schema, model } from "mongoose";

interface UserDocument {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: Date;
}

const userSchema = new Schema<UserDocument>(
  {
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true },
    passwordHash: { type: String, required: true },
    createdAt: { type: Date, required: true }
  },
  {
    versionKey: false
  }
);

export const UserModel = model<UserDocument>("User", userSchema);
