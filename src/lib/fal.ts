import { fal } from "@fal-ai/client";

if (!process.env.FAL_KEY) {
  console.warn(
    "⚠️  FAL_KEY is not set. Add it to your .env.local file.\n" +
      "   Get your key at: https://fal.ai → Dashboard → API Keys"
  );
}

fal.config({
  credentials: process.env.FAL_KEY ?? "",
});

export { fal };

export const PIKA_MODEL = "fal-ai/pika/v2.2/image-to-video" as const;
