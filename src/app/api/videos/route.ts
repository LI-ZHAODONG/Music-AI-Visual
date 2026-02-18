import { prisma } from "@/lib/prisma";
import { NextRequest } from "next/server";

// GET /api/videos?sessionId=xxx  — fetch all videos for this session
export async function GET(req: NextRequest) {
  try {
    const sessionId = req.nextUrl.searchParams.get("sessionId");
    if (!sessionId) {
      return Response.json({ error: "sessionId is required." }, { status: 400 });
    }

    const videos = await prisma.video.findMany({
      where: { sessionId },
      orderBy: { createdAt: "desc" },
    });

    return Response.json({ videos });
  } catch (err) {
    console.error("[GET /api/videos]", err);
    return Response.json({ error: "Failed to fetch videos." }, { status: 500 });
  }
}

// POST /api/videos  — save a new generated video
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { sessionId, videoUrl, prompt } = body as {
      sessionId?: string;
      videoUrl?: string;
      prompt?: string;
    };

    if (!sessionId || !videoUrl || !prompt) {
      return Response.json(
        { error: "sessionId, videoUrl, and prompt are required." },
        { status: 400 }
      );
    }

    const video = await prisma.video.create({
      data: { sessionId, videoUrl, prompt },
    });

    return Response.json({ video }, { status: 201 });
  } catch (err) {
    console.error("[POST /api/videos]", err);
    return Response.json({ error: "Failed to save video." }, { status: 500 });
  }
}
