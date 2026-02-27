import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// DELETE /api/folders/[id]  body: { sessionId }
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const { sessionId } = await req.json();
  if (!sessionId) return NextResponse.json({ error: "sessionId required" }, { status: 400 });

  const folder = await prisma.folder.findUnique({ where: { id } });
  if (!folder || folder.sessionId !== sessionId) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  // Unlink videos from this folder before deleting
  await prisma.video.updateMany({ where: { folderId: id }, data: { folderId: null } });
  await prisma.folder.delete({ where: { id } });

  return NextResponse.json({ ok: true });
}

// PATCH /api/folders/[id]  body: { name, sessionId }
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const { name, sessionId } = await req.json();
  if (!name?.trim() || !sessionId) {
    return NextResponse.json({ error: "name and sessionId required" }, { status: 400 });
  }

  const folder = await prisma.folder.findUnique({ where: { id } });
  if (!folder || folder.sessionId !== sessionId) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const updated = await prisma.folder.update({
    where: { id },
    data: { name: name.trim() },
    include: { _count: { select: { videos: true } } },
  });

  return NextResponse.json({ folder: updated });
}
