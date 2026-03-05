import mongoose from "mongoose";

export const connectDatabase = async (mongodbUri: string): Promise<void> => {
  await mongoose.connect(mongodbUri);
  console.log(`🗄️ MongoDB conectado: ${mongoose.connection.name}`);
};
