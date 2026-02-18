import { fal, PIKA_MODEL } from "@/lib/fal";

export async function POST(req: Request) {
  try {
    if (!process.env.FAL_KEY) {
      return Response.json(
        { error: "FAL_KEY is not configured. Add it to .env.local." },
        { status: 500 }
      );
    }

    const body = await req.json();
    const { imageUrl, prompt } = body as { imageUrl?: string; prompt?: string };

    if (!imageUrl || typeof imageUrl !== "string") {
      return Response.json({ error: "imageUrl is required." }, { status: 400 });
    }
    if (!prompt || typeof prompt !== "string" || prompt.trim().length === 0) {
      return Response.json({ error: "prompt is required." }, { status: 400 });
    }
    if (prompt.trim().length > 500) {
      return Response.json(
        { error: "Prompt must be under 500 characters." },
        { status: 400 }
      );
    }

    // Submit job to fal.ai queue (non-blocking — returns immediately)
    const { request_id } = await fal.queue.submit(PIKA_MODEL, {
      input: {
        image_url: imageUrl,
        prompt: prompt.trim(),
        resolution: "720p",
        duration: "5",
      },
    });

    return Response.json({ requestId: request_id });
  } catch (err) {
    console.error("[generate] Error:", err);
    return Response.json(
      { error: "Failed to start generation. Please try again." },
      { status: 500 }
    );
  }
}
