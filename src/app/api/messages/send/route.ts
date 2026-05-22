import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { messages, chatMembers, chats } from "@/db/schema";
import { verifyAccessToken, getTokenFromRequest } from "@/lib/auth";
import { sendMessageSchema } from "@/lib/validation";
import { eq, and } from "drizzle-orm";

export async function POST(request: NextRequest) {
  try {
    const token = getTokenFromRequest(request);
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const decoded = verifyAccessToken(token);
    if (!decoded) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }

    const body = await request.json();

    // Validate input
    const validationResult = sendMessageSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        { error: "Validation failed", details: validationResult.error.flatten() },
        { status: 400 }
      );
    }

    const { chatId, content, type, replyToId } = validationResult.data;

    // Verify user is member of chat
    const isMember = await db
      .select()
      .from(chatMembers)
      .where(
        and(
          eq(chatMembers.chatId, chatId),
          eq(chatMembers.userId, decoded.userId)
        )
      )
      .limit(1);

    if (isMember.length === 0) {
      return NextResponse.json(
        { error: "Not a member of this chat" },
        { status: 403 }
      );
    }

    // Create message
    const newMessage = await db
      .insert(messages)
      .values({
        chatId,
        senderId: decoded.userId,
        content,
        type,
        replyToId,
      })
      .returning() as any[];

    const message = newMessage[0];

    // Update chat's lastMessageAt
    await db
      .update(chats)
      .set({ lastMessageAt: new Date() })
      .where(eq(chats.id, chatId));

    return NextResponse.json({ message }, { status: 201 });
  } catch (error) {
    console.error("Error sending message:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
