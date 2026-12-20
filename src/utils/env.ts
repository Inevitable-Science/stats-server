import { z } from "zod";
import dotenv from "dotenv";
dotenv.config();

const EnvSchema = z.object({
  INFURA_PROJECT_ID: z.string(),
  INFURA_SECRET: z.string(),
  ALCHEMY_KEY: z.string(),
  ZAPPER_KEY: z.string(),
  SUBGRAPH_KEY: z.string(),
  APP_PASSWORD: z.string(),
  MONGO_URI: z.string(),
  DISCORD_WEBHOOK_URL: z.string(),
  // Also used by the incoming X webhook. Never substitute an outbound key here.
  X_API_KEY: z.string(),
  X_FOLLOWERS_PROVIDER: z.enum(["twitterapi.io", "blipbird"]).default("twitterapi.io"),
  BLIPBIRD_API_KEY: z.string().trim().optional(),
}).refine(
  (env) => env.X_FOLLOWERS_PROVIDER !== "blipbird" || !!env.BLIPBIRD_API_KEY,
  { message: "BLIPBIRD_API_KEY is required for Blipbird follower reads" }
);

export const ENV = EnvSchema.parse(process.env);

export type Env = z.infer<typeof EnvSchema>;
