import {
  pgTable,
  text,
  timestamp,
  uuid,
  boolean,
  integer,
  varchar,
  jsonb,
  pgEnum,
  uniqueIndex,
  index,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

// Enums
export const roleEnum = pgEnum("role", ["admin", "moderator", "member"]);
export const messageTypeEnum = pgEnum("message_type", [
  "text",
  "image",
  "video",
  "audio",
  "file",
]);
export const chatTypeEnum = pgEnum("chat_type", [
  "private",
  "group",
  "channel",
]);
export const requestStatusEnum = pgEnum("request_status", [
  "pending",
  "accepted",
  "blocked",
  "rejected",
]);

// Users Table
export const users = pgTable(
  "users",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    firstName: text("first_name").notNull(),
    lastName: text("last_name").notNull(),
    nickname: varchar("nickname", { length: 50 }).notNull().unique(),
    email: varchar("email", { length: 255 }).notNull().unique(),
    passwordHash: text("password_hash").notNull(),
    avatar: text("avatar"),
    bio: text("bio"),
    status: text("status").default("online"),
    dateOfBirth: timestamp("date_of_birth"),
    lastSeen: timestamp("last_seen"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("users_email_idx").on(table.email),
    uniqueIndex("users_nickname_idx").on(table.nickname),
    index("users_status_idx").on(table.status),
    index("users_created_at_idx").on(table.createdAt),
  ]
);

// User Settings Table
export const userSettings = pgTable("user_settings", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  accentColor: varchar("accent_color", { length: 7 }).default("#3b82f6"),
  darkMode: boolean("dark_mode").default(true),
  compactMode: boolean("compact_mode").default(false),
  animationIntensity: integer("animation_intensity").default(100),
  notificationsEnabled: boolean("notifications_enabled").default(true),
  soundEnabled: boolean("sound_enabled").default(true),
  privateProfile: boolean("private_profile").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Chats Table (for private, group, and channel chats)
export const chats = pgTable(
  "chats",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    type: chatTypeEnum("type").notNull(),
    name: varchar("name", { length: 255 }),
    description: text("description"),
    avatar: text("avatar"),
    creatorId: uuid("creator_id").references(() => users.id, {
      onDelete: "set null",
    }),
    isPublic: boolean("is_public").default(true),
    lastMessageAt: timestamp("last_message_at"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [
    index("chats_type_idx").on(table.type),
    index("chats_creator_id_idx").on(table.creatorId),
    index("chats_last_message_at_idx").on(table.lastMessageAt),
  ]
);

// Chat Members Table
export const chatMembers = pgTable(
  "chat_members",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    chatId: uuid("chat_id")
      .notNull()
      .references(() => chats.id, { onDelete: "cascade" }),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    role: roleEnum("role").default("member"),
    joinedAt: timestamp("joined_at").defaultNow().notNull(),
    mutedUntil: timestamp("muted_until"),
    lastReadMessageId: uuid("last_read_message_id"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("chat_members_chat_id_idx").on(table.chatId),
    index("chat_members_user_id_idx").on(table.userId),
    index("chat_members_role_idx").on(table.role),
  ]
);

// Messages Table
export const messages: any = pgTable(
  "messages",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    chatId: uuid("chat_id")
      .notNull()
      .references(() => chats.id, { onDelete: "cascade" }),
    senderId: uuid("sender_id")
      .notNull()
      .references(() => users.id, { onDelete: "set null" }),
    content: text("content"),
    type: messageTypeEnum("type").default("text"),
    replyToId: uuid("reply_to_id").references(() => messages.id, {
      onDelete: "set null",
    }),
    editedAt: timestamp("edited_at"),
    deletedAt: timestamp("deleted_at"),
    reactions: jsonb("reactions").default(sql`'{}'::jsonb`),
    metadata: jsonb("metadata"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table: any) => [
    index("messages_chat_id_idx").on(table.chatId),
    index("messages_sender_id_idx").on(table.senderId),
    index("messages_created_at_idx").on(table.createdAt),
    index("messages_reply_to_id_idx").on(table.replyToId),
  ]
);

// Attachments Table
export const attachments = pgTable(
  "attachments",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    messageId: uuid("message_id")
      .notNull()
      .references(() => messages.id, { onDelete: "cascade" }),
    fileName: varchar("file_name", { length: 255 }).notNull(),
    fileSize: integer("file_size").notNull(),
    mimeType: varchar("mime_type", { length: 100 }).notNull(),
    fileUrl: text("file_url").notNull(),
    thumbnailUrl: text("thumbnail_url"),
    duration: integer("duration"),
    width: integer("width"),
    height: integer("height"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [index("attachments_message_id_idx").on(table.messageId)]
);

// Chat Requests Table
export const chatRequests = pgTable(
  "chat_requests",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    senderId: uuid("sender_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    recipientId: uuid("recipient_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    chatId: uuid("chat_id").references(() => chats.id, {
      onDelete: "set null",
    }),
    status: requestStatusEnum("status").default("pending"),
    message: text("message"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    respondedAt: timestamp("responded_at"),
  },
  (table) => [
    index("chat_requests_sender_id_idx").on(table.senderId),
    index("chat_requests_recipient_id_idx").on(table.recipientId),
    index("chat_requests_status_idx").on(table.status),
  ]
);

// Blocked Users Table
export const blockedUsers = pgTable(
  "blocked_users",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    blockedUserId: uuid("blocked_user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    reason: text("reason"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("blocked_users_user_id_idx").on(table.userId),
    index("blocked_users_blocked_user_id_idx").on(table.blockedUserId),
  ]
);

// Pinned Messages Table
export const pinnedMessages = pgTable(
  "pinned_messages",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    chatId: uuid("chat_id")
      .notNull()
      .references(() => chats.id, { onDelete: "cascade" }),
    messageId: uuid("message_id")
      .notNull()
      .references(() => messages.id, { onDelete: "cascade" }),
    pinnedBy: uuid("pinned_by")
      .notNull()
      .references(() => users.id, { onDelete: "set null" }),
    pinnedAt: timestamp("pinned_at").defaultNow().notNull(),
  },
  (table) => [
    index("pinned_messages_chat_id_idx").on(table.chatId),
    index("pinned_messages_message_id_idx").on(table.messageId),
  ]
);

// Notifications Table
export const notifications = pgTable(
  "notifications",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    type: varchar("type", { length: 50 }).notNull(),
    content: text("content").notNull(),
    relatedMessageId: uuid("related_message_id").references(() => messages.id, {
      onDelete: "set null",
    }),
    relatedUserId: uuid("related_user_id").references(() => users.id, {
      onDelete: "set null",
    }),
    relatedChatId: uuid("related_chat_id").references(() => chats.id, {
      onDelete: "set null",
    }),
    isRead: boolean("is_read").default(false),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("notifications_user_id_idx").on(table.userId),
    index("notifications_is_read_idx").on(table.isRead),
    index("notifications_created_at_idx").on(table.createdAt),
  ]
);

// Sessions Table
export const sessions = pgTable(
  "sessions",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    token: text("token").notNull().unique(),
    refreshToken: text("refresh_token").notNull().unique(),
    expiresAt: timestamp("expires_at").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("sessions_user_id_idx").on(table.userId),
    index("sessions_token_idx").on(table.token),
  ]
);

// Typing Indicators (for real-time typing status)
export const typingIndicators = pgTable(
  "typing_indicators",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    chatId: uuid("chat_id")
      .notNull()
      .references(() => chats.id, { onDelete: "cascade" }),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    startedAt: timestamp("started_at").defaultNow().notNull(),
    expiresAt: timestamp("expires_at").notNull(),
  },
  (table) => [
    index("typing_indicators_chat_id_idx").on(table.chatId),
    index("typing_indicators_user_id_idx").on(table.userId),
  ]
);
