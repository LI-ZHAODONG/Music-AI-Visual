import { prisma } from "@/lib/prisma";

// DELETE /api/videos/[id]  — delete a video (only if it belongs to this session)
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();
    const { sessionId } = body as { sessionId?: string };

    if (!sessionId) {
      return Response.json({ error: "sessionId is required." }, { status: 400 });
    }

    const video = await prisma.video.findFirst({ where: { id, sessionId } });
    if (!video) {
      return Response.json({ error: "Video not found." }, { status: 404 });
    }

    await prisma.video.delete({ where: { id } });
    return Response.json({ success: true });
  } catch (err) {
    console.error("[DELETE /api/videos/[id]]", err);
    return Response.json({ error: "Failed to delete video." }, { status: 500 });
  }
}

// PATCH /api/videos/[id]  — update folderId or isFavorite
export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();
    const { sessionId, folderId, isFavorite } = body as {
      sessionId?: string;
      folderId?: string | null;
      isFavorite?: boolean;
    };

    if (!sessionId) {
      return Response.json({ error: "sessionId is required." }, { status: 400 });
    }

    const video = await prisma.video.findFirst({ where: { id, sessionId } });
    if (!video) {
      return Response.json({ error: "Video not found." }, { status: 404 });
    }

    const updated = await prisma.video.update({
      where: { id },
      data: {
        ...(folderId !== undefined && { folderId }),
        ...(isFavorite !== undefined && { isFavorite }),
      },
    });

    return Response.json({ video: updated });
  } catch (err) {
    console.error("[PATCH /api/videos/[id]]", err);
    return Response.json({ error: "Failed to update video." }, { status: 500 });
  }
}
