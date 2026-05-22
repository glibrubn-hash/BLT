import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { chats, chatMembers, users } from "@/db/schema";
import { verifyAccessToken, getTokenFromRequest } from "@/lib/auth";
import { and, eq } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    const token = getTokenFromRequest(request);
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const decoded = verifyAccessToken(token);
    if (!decoded) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }

    // Get all chats for user
    const userChats = await db
      .select({
        id: chats.id,
        type: chats.type,
        name: chats.name,
        avatar: chats.avatar,
        lastMessageAt: chats.lastMessageAt,
        createdAt: chats.createdAt,
      })
      .from(chats)
      .innerJoin(
        chatMembers,
        and(
          eq(chats.id, chatMembers.chatId),
          eq(chatMembers.userId, decoded.userId)
        )
      )
      .orderBy(chats.lastMessageAt);

    return NextResponse.json({ chats: userChats }, { status: 200 });
  } catch (error) {
    console.error("Error fetching chats:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
