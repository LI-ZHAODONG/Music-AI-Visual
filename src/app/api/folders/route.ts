import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/folders?sessionId=xxx
export async function GET(req: NextRequest) {
  const sessionId = req.nextUrl.searchParams.get("sessionId");
  if (!sessionId) return NextResponse.json({ error: "sessionId required" }, { status: 400 });

  const folders = await prisma.folder.findMany({
    where: { sessionId },
    orderBy: { createdAt: "asc" },
    include: { _count: { select: { videos: true } } },
  });

  return NextResponse.json({ folders });
}

// POST /api/folders  { name, sessionId }
export async function POST(req: NextRequest) {
  const { name, sessionId } = await req.json();
  if (!name?.trim() || !sessionId) {
    return NextResponse.json({ error: "name and sessionId required" }, { status: 400 });
  }

  const folder = await prisma.folder.create({
    data: { name: name.trim(), sessionId },
    include: { _count: { select: { videos: true } } },
  });

  return NextResponse.json({ folder }, { status: 201 });
}
