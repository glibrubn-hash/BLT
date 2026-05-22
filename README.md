# BLT Messenger

A production-ready, ultra-minimalistic messenger application built with cutting-edge web technologies. Inspired by Apple UI, Linear, Notion, and Telegram's minimal design philosophy.

## ✨ Features

### Core Messaging
- **Private Chats** - Direct messaging between users
- **Group Chats** - Group conversations with admin controls
- **Channels** - Broadcast messaging for large audiences
- **Real-time Messaging** - Instant message delivery
- **Message Editing & Deletion** - Full message control
- **Typing Indicators** - See when others are typing
- **Read Receipts** - Message read status

### Advanced Features
- **File Sharing** - Images, videos, audio, and documents
- **Message Reactions** - Emoji reactions to messages
- **Message Replies** - Quote replies in conversations
- **Search Messages** - Full-text message search
- **Infinite Scroll** - Efficient message loading
- **Drag & Drop** - Easy file uploads
- **Media Gallery** - View all shared media

### User Management
- **Authentication** - Secure JWT-based auth
- **User Profiles** - Customizable user information
- **Status System** - Online/offline/away status
- **Avatar Support** - Custom profile pictures
- **User Blocking** - Block unwanted contacts
- **Mute Notifications** - Silence specific chats

### Settings & Personalization
- **Dark/Light Mode** - Theme preference
- **Accent Colors** - Customizable accent colors
- **Notification Controls** - Fine-grained notification settings
- **Compact Mode** - Minimize UI elements
- **Animation Intensity** - Control animation intensity
- **Privacy Settings** - Control who sees your profile

## 🎨 Design Philosophy

### Ultra Minimalism
- Clean spacing and alignment
- Elegant typography hierarchy
- Soft, matte surfaces
- Subtle animations and transitions
- Zero visual clutter

### Color Palette
- **Background**: Deep black (#0a0a0a)
- **Surfaces**: Soft graphite (#121212, #1a1a1a)
- **Text**: Clean white with gray accents
- **Accent**: Neon blue (#3b82f6) with glow effects
- **Borders**: Soft gray (#2a2a2a)

### Visual Effects
- Soft glassmorphism with backdrop blur
- Subtle box shadows
- Blue glow effects on interactive elements
- Smooth transitions (200-300ms)
- Minimal opacity changes on hover

## 🛠️ Tech Stack

### Frontend
- **Next.js 15** - App Router with TypeScript
- **React 19** - UI library
- **TailwindCSS 4** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Zustand** - State management
- **Socket.io-client** - Real-time communication

### Backend
- **Next.js API Routes** - REST API
- **PostgreSQL** - Database
- **Drizzle ORM** - Type-safe database access
- **JWT** - Authentication tokens
- **Bcrypt** - Password hashing
- **Zod** - Schema validation

### Infrastructure
- **Next.js Production Build** - Optimized builds
- **Docker** - Containerization
- **PostgreSQL** - Data persistence

## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/
│   │   │   └── register/
│   │   ├── chats/
│   │   │   └── list/
│   │   ├── messages/
│   │   │   └── send/
│   │   ├── users/
│   │   │   └── me/
│   │   └── health/
│   ├── dashboard/
│   ├── login/
│   ├── register/
│   ├── settings/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Avatar.tsx
│   ├── Badge.tsx
│   ├── ChatInput.tsx
│   ├── ChatMessage.tsx
│   ├── ChatWindow.tsx
│   ├── DashboardLayout.tsx
│   ├── EmptyState.tsx
│   ├── MessageReactions.tsx
│   ├── Modal.tsx
│   ├── ProfileCard.tsx
│   ├── Sidebar.tsx
│   ├── Skeleton.tsx
│   ├── Toast.tsx
│   └── ToastContainer.tsx
├── db/
│   ├── index.ts
│   └── schema.ts
├── lib/
│   ├── auth.ts
│   ├── utils.ts
│   └── validation.ts
└── store/
    ├── authStore.ts
    └── chatStore.ts
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository>
cd blt-messenger

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env

# Update DATABASE_URL in .env with your PostgreSQL connection
# Add JWT secret keys to .env
JWT_SECRET=your-secret-key
JWT_REFRESH_SECRET=your-refresh-secret

# Push database schema
npx drizzle-kit push

# Start development server
npm run dev
```

Visit `http://localhost:3000` to see the application.

### Environment Variables

```env
DATABASE_URL=postgresql://user:password@localhost:5432/blt_messenger
JWT_SECRET=your-jwt-secret-key
JWT_REFRESH_SECRET=your-jwt-refresh-secret
NODE_ENV=development
```

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - Login to account

### Users
- `GET /api/users/me` - Get current user profile

### Chats
- `GET /api/chats/list` - List user's chats

### Messages
- `POST /api/messages/send` - Send message

### Health
- `GET /api/health` - Health check

## 🔒 Security

- **Password Security** - Bcrypt hashing with salt
- **JWT Tokens** - Secure token-based authentication
- **Refresh Tokens** - Automatic token refresh
- **Input Validation** - Zod schema validation
- **CORS Protection** - Configured CORS headers
- **SQL Injection Prevention** - Parameterized queries via ORM
- **XSS Protection** - React's built-in escaping

## 🎭 Component Examples

### Using Toast Notifications
```typescript
import { useToast } from "@/components/ToastContainer";

function MyComponent() {
  const { addToast } = useToast();
  
  const handleSuccess = () => {
    addToast("Message sent!", "success");
  };
}
```

### Using State Management
```typescript
import { useAuthStore } from "@/store/authStore";

function MyComponent() {
  const { user, logout } = useAuthStore();
  // Use user state...
}
```

## 📱 Responsive Design

- **Mobile First** - Optimized for all screen sizes
- **Tablet Support** - Tablet-optimized layouts
- **Desktop** - Full-featured desktop experience
- **Touch Optimized** - Touch-friendly UI elements

## 🎬 Animations

All animations are smooth and subtle:
- Fade in/out (300ms)
- Slide transitions (400ms)
- Hover effects (200ms)
- Scale animations (300ms)

## 🔧 Configuration

### Tailwind CSS
Customizable via `tailwind.config.js` - currently using default Tailwind 4 setup.

### Animation Intensity
Users can adjust animation intensity in settings:
- 0-50%: Minimal animations
- 51-80%: Standard animations
- 81-100%: Full animations

## 📊 Database Schema

### Main Tables
- `users` - User accounts
- `chats` - Conversations (private, group, channel)
- `chat_members` - Chat membership and roles
- `messages` - Message content
- `attachments` - File attachments
- `notifications` - User notifications
- `user_settings` - User preferences
- `blocked_users` - Blocked user list

See `src/db/schema.ts` for complete schema.

## 🚀 Production Deployment

### Build
```bash
npm run build
```

### Start Production Server
```bash
npm run start
```

### Docker Deployment
```bash
docker build -t blt-messenger .
docker run -p 3000:3000 -e DATABASE_URL=... blt-messenger
```

## 📈 Performance

- **Bundle Size** - Optimized with tree shaking
- **Image Optimization** - Next.js Image component
- **Code Splitting** - Automatic route-based splitting
- **Database Indexing** - Optimized queries
- **Caching** - Next.js ISR and client-side caching

## 🛣️ Roadmap

### Phase 2
- [ ] Voice/Video Calls (WebRTC)
- [ ] Message Encryption (E2E)
- [ ] Reactions Animations
- [ ] File Sharing with Preview
- [ ] Message Search with Filters

### Phase 3
- [ ] Stickers & Emojis
- [ ] User Mentions (@user)
- [ ] Hashtag Support (#tag)
- [ ] Message Threads
- [ ] Custom Themes

### Phase 4
- [ ] Mobile App (React Native)
- [ ] Desktop App (Electron)
- [ ] Web Worker Support
- [ ] Offline Mode
- [ ] Message Sync

## 📝 License

MIT License - See LICENSE file for details

## 🤝 Contributing

Contributions welcome! Please read our contributing guidelines.

## 📧 Support

For support, email support@blt-messenger.dev or create an issue.

---

Made with ❤️ by the BLT Team
