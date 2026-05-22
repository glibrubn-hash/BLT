# BLT Messenger API Documentation

Complete API reference for BLT Messenger backend endpoints.

## Base URL

```
http://localhost:3000/api
```

## Authentication

All protected endpoints require a Bearer token in the Authorization header:

```
Authorization: Bearer <access_token>
```

## Response Format

All endpoints return JSON responses with the following format:

```json
{
  "data": {},
  "error": null,
  "status": 200
}
```

## Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `409` - Conflict
- `500` - Internal Server Error

---

## Authentication Endpoints

### Register
Create a new user account.

**Endpoint:** `POST /auth/register`

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "nickname": "johndoe",
  "email": "john@example.com",
  "dateOfBirth": "2000-01-15",
  "password": "SecurePass123!",
  "confirmPassword": "SecurePass123!"
}
```

**Validation Rules:**
- First Name: 1-50 characters
- Last Name: 1-50 characters
- Nickname: 3-50 characters, alphanumeric + underscore/hyphen
- Email: Valid email format
- Date of Birth: Must be 13+ years old
- Password: Min 8 chars, must include uppercase, lowercase, number, special char
- Confirm Password: Must match password

**Response (201):**
```json
{
  "user": {
    "id": "uuid",
    "firstName": "John",
    "lastName": "Doe",
    "nickname": "johndoe",
    "email": "john@example.com",
    "createdAt": "2024-01-15T10:30:00Z"
  },
  "accessToken": "eyJhbGc...",
  "refreshToken": "eyJhbGc..."
}
```

**Error (409):**
```json
{
  "error": "Email already registered"
}
```

### Login
Authenticate user with email and password.

**Endpoint:** `POST /auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

**Response (200):**
```json
{
  "user": {
    "id": "uuid",
    "firstName": "John",
    "lastName": "Doe",
    "nickname": "johndoe",
    "email": "john@example.com",
    "avatar": "https://...",
    "bio": "User bio",
    "status": "online",
    "createdAt": "2024-01-15T10:30:00Z"
  },
  "accessToken": "eyJhbGc...",
  "refreshToken": "eyJhbGc..."
}
```

**Error (401):**
```json
{
  "error": "Invalid email or password"
}
```

---

## User Endpoints

### Get Current User
Retrieve authenticated user's profile.

**Endpoint:** `GET /users/me`

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200):**
```json
{
  "user": {
    "id": "uuid",
    "firstName": "John",
    "lastName": "Doe",
    "nickname": "johndoe",
    "email": "john@example.com",
    "avatar": "https://...",
    "bio": "User bio",
    "status": "online",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

---

## Chat Endpoints

### List Chats
Get all chats for authenticated user.

**Endpoint:** `GET /chats/list`

**Headers:**
```
Authorization: Bearer <access_token>
```

**Query Parameters:**
- `limit` (optional): Number of chats to return (default: 50)
- `offset` (optional): Number of chats to skip (default: 0)

**Response (200):**
```json
{
  "chats": [
    {
      "id": "uuid",
      "type": "private",
      "name": "John Doe",
      "avatar": "https://...",
      "lastMessageAt": "2024-01-15T10:30:00Z",
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

### Create Chat
Create a new chat (private, group, or channel).

**Endpoint:** `POST /chats/create`

**Headers:**
```
Authorization: Bearer <access_token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "type": "group",
  "name": "Project Team",
  "description": "Team discussing project details",
  "isPublic": true
}
```

**Response (201):**
```json
{
  "chat": {
    "id": "uuid",
    "type": "group",
    "name": "Project Team",
    "description": "Team discussing project details",
    "creatorId": "uuid",
    "isPublic": true,
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

### Get Chat Details
Retrieve specific chat information.

**Endpoint:** `GET /chats/:chatId`

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200):**
```json
{
  "chat": {
    "id": "uuid",
    "type": "group",
    "name": "Project Team",
    "description": "Team discussing project details",
    "avatar": "https://...",
    "creatorId": "uuid",
    "isPublic": true,
    "members": [
      {
        "id": "uuid",
        "firstName": "John",
        "lastName": "Doe",
        "nickname": "johndoe",
        "role": "admin"
      }
    ],
    "lastMessageAt": "2024-01-15T10:30:00Z",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

---

## Message Endpoints

### Send Message
Send a message to a chat.

**Endpoint:** `POST /messages/send`

**Headers:**
```
Authorization: Bearer <access_token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "chatId": "uuid",
  "content": "Hello everyone!",
  "type": "text",
  "replyToId": "uuid (optional)"
}
```

**Message Types:**
- `text` - Plain text message
- `image` - Image file
- `video` - Video file
- `audio` - Audio file
- `file` - Document/file

**Response (201):**
```json
{
  "message": {
    "id": "uuid",
    "chatId": "uuid",
    "senderId": "uuid",
    "content": "Hello everyone!",
    "type": "text",
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

### Get Chat Messages
Retrieve messages from a chat.

**Endpoint:** `GET /chats/:chatId/messages`

**Headers:**
```
Authorization: Bearer <access_token>
```

**Query Parameters:**
- `limit`: Number of messages (default: 50, max: 100)
- `offset`: Starting position (default: 0)
- `search` (optional): Search term in message content

**Response (200):**
```json
{
  "messages": [
    {
      "id": "uuid",
      "chatId": "uuid",
      "senderId": "uuid",
      "senderName": "John Doe",
      "content": "Hello everyone!",
      "type": "text",
      "reactions": {
        "👍": ["uuid1", "uuid2"],
        "❤️": ["uuid3"]
      },
      "replyTo": {
        "id": "uuid",
        "content": "Previous message..."
      },
      "createdAt": "2024-01-15T10:30:00Z",
      "editedAt": null,
      "deletedAt": null
    }
  ],
  "total": 150,
  "hasMore": true
}
```

### Edit Message
Edit a message.

**Endpoint:** `PUT /messages/:messageId`

**Headers:**
```
Authorization: Bearer <access_token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "content": "Updated message content"
}
```

**Response (200):**
```json
{
  "message": {
    "id": "uuid",
    "content": "Updated message content",
    "editedAt": "2024-01-15T10:35:00Z"
  }
}
```

### Delete Message
Delete a message (soft delete).

**Endpoint:** `DELETE /messages/:messageId`

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200):**
```json
{
  "message": {
    "id": "uuid",
    "deletedAt": "2024-01-15T10:35:00Z"
  }
}
```

### Add Reaction
Add an emoji reaction to a message.

**Endpoint:** `POST /messages/:messageId/reactions`

**Headers:**
```
Authorization: Bearer <access_token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "emoji": "👍"
}
```

**Response (200):**
```json
{
  "reactions": {
    "👍": ["uuid1", "uuid2"]
  }
}
```

### Remove Reaction
Remove an emoji reaction from a message.

**Endpoint:** `DELETE /messages/:messageId/reactions/:emoji`

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200):**
```json
{
  "reactions": {
    "👍": ["uuid2"]
  }
}
```

---

## File Upload Endpoints

### Upload Attachment
Upload a file attachment to a message.

**Endpoint:** `POST /attachments/upload`

**Headers:**
```
Authorization: Bearer <access_token>
Content-Type: multipart/form-data
```

**Form Data:**
- `file`: File to upload (max 50MB)
- `messageId`: UUID of message
- `type`: File type (image, video, audio, file)

**Response (201):**
```json
{
  "attachment": {
    "id": "uuid",
    "messageId": "uuid",
    "fileName": "photo.jpg",
    "fileSize": 2048000,
    "mimeType": "image/jpeg",
    "fileUrl": "https://cdn.example.com/...",
    "thumbnailUrl": "https://cdn.example.com/...",
    "width": 1920,
    "height": 1080,
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

---

## Chat Request Endpoints

### Send Chat Request
Send a chat request to a user.

**Endpoint:** `POST /requests/create`

**Headers:**
```
Authorization: Bearer <access_token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "recipientNickname": "johndoe",
  "message": "Hey, let's chat!"
}
```

**Response (201):**
```json
{
  "request": {
    "id": "uuid",
    "senderId": "uuid",
    "recipientId": "uuid",
    "status": "pending",
    "message": "Hey, let's chat!",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

### Accept Chat Request
Accept an incoming chat request.

**Endpoint:** `POST /requests/:requestId/accept`

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200):**
```json
{
  "request": {
    "id": "uuid",
    "status": "accepted",
    "chatId": "uuid",
    "respondedAt": "2024-01-15T10:35:00Z"
  }
}
```

### Reject Chat Request
Reject a chat request.

**Endpoint:** `POST /requests/:requestId/reject`

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200):**
```json
{
  "request": {
    "id": "uuid",
    "status": "rejected",
    "respondedAt": "2024-01-15T10:35:00Z"
  }
}
```

---

## Notification Endpoints

### Get Notifications
Retrieve user notifications.

**Endpoint:** `GET /notifications`

**Headers:**
```
Authorization: Bearer <access_token>
```

**Query Parameters:**
- `limit`: Number of notifications (default: 20)
- `offset`: Starting position (default: 0)
- `unreadOnly`: Show only unread (default: false)

**Response (200):**
```json
{
  "notifications": [
    {
      "id": "uuid",
      "type": "message",
      "content": "John sent you a message",
      "relatedUserId": "uuid",
      "relatedChatId": "uuid",
      "relatedMessageId": "uuid",
      "isRead": false,
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

### Mark as Read
Mark notification as read.

**Endpoint:** `PUT /notifications/:notificationId/read`

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200):**
```json
{
  "notification": {
    "id": "uuid",
    "isRead": true
  }
}
```

---

## Error Handling

All errors follow this format:

```json
{
  "error": "Error message",
  "details": {}
}
```

### Common Errors

**Validation Error (400):**
```json
{
  "error": "Validation failed",
  "details": {
    "fieldErrors": {
      "email": ["Invalid email address"]
    }
  }
}
```

**Unauthorized (401):**
```json
{
  "error": "Invalid token"
}
```

**Forbidden (403):**
```json
{
  "error": "Not a member of this chat"
}
```

**Not Found (404):**
```json
{
  "error": "Chat not found"
}
```

**Conflict (409):**
```json
{
  "error": "Email already registered"
}
```

---

## Rate Limiting

Rate limiting is applied per user:
- 100 requests per minute
- 1000 requests per hour

Rate limit headers:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1642339200
```

---

## WebSocket Events (Real-time)

For real-time features, connect to WebSocket:

```
ws://localhost:3000/socket.io
```

### Events

**message.new**
```json
{
  "event": "message.new",
  "data": {
    "id": "uuid",
    "chatId": "uuid",
    "content": "Hello!",
    "senderName": "John Doe"
  }
}
```

**typing.start**
```json
{
  "event": "typing.start",
  "data": {
    "chatId": "uuid",
    "userId": "uuid",
    "userName": "John Doe"
  }
}
```

**user.online**
```json
{
  "event": "user.online",
  "data": {
    "userId": "uuid",
    "status": "online"
  }
}
```

---

## Pagination

Endpoints supporting pagination use:

- `limit`: Items per page (default: 50, max: 100)
- `offset`: Items to skip (default: 0)

Response includes:
```json
{
  "data": [],
  "total": 150,
  "limit": 50,
  "offset": 0,
  "hasMore": true
}
```

---

## Version

API Version: **v1**
Last Updated: January 2024
