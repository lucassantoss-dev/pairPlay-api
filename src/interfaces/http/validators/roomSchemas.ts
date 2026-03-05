import { z } from "zod";

export const createRoomSchema = z.object({
  title: z.string().min(2),
  streamingId: z.string().min(1),
  provider: z.string().min(2),
  visibility: z.enum(["private", "public"]).optional()
});

export const joinRoomSchema = z.object({
  inviteCode: z.string().min(4)
});
