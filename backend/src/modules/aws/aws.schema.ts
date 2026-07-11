import { z } from "zod";

export const connectAwsSchema = z.object({
  accessKeyId: z.string().min(16),
  secretAccessKey: z.string().min(20),
  region: z.string().min(3),
});

export type ConnectAwsInput = z.infer<typeof connectAwsSchema>;