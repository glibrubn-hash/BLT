# BLT Messenger - Quick Start Guide

Get up and running with BLT Messenger in minutes!

## 🚀 5-Minute Setup

### Step 1: Clone & Install
```bash
git clone <repository>
cd blt-messenger
npm install
```

### Step 2: Configure Database
```bash
# Copy environment template
cp .env.example .env

# Update DATABASE_URL in .env
DATABASE_URL=postgresql://user:password@localhost:5432/blt_messenger
```

### Step 3: Initialize Database
```bash
# Make sure PostgreSQL is running
npx drizzle-kit push
```

### Step 4: Start Development Server
```bash
npm run dev
```

Open `http://localhost:3000` in your browser!

## 📱 Using the App

### 1. Create Account
- Click "Get Started" on landing page
- Fill in registration form
- Password must have: uppercase, lowercase, number, special char
- Wait for account creation confirmation

### 2. Login
- Enter email and password
- You're authenticated with JWT tokens
- Tokens auto-refresh every 15 minutes

### 3. Start Messaging
- Click "Create Chat" to start conversation
- Search for users by nickname
- Send message requests
- Receive and accept chat requests

### 4. Send Messages
- Type in message input
- Press Shift+Enter for new line
- Press Enter to send
- Add attachments with 📎 button
- React with emoji reactions

### 5. Customize Settings
- Click settings icon in sidebar
- Change accent colors
- Toggle notifications
- Set privacy preferences

## 🎨 Customization

### Change Accent Color
In `src/app/globals.css`:
```css
:root {
  --accent: #3b82f6; /* Change to any color */
}
```

### Modify Theme
Edit color values in `globals.css`:
```css
--background: #0a0a0a;    /* Main background */
--surface: #121212;        /* Card backgrounds */
--border: #2a2a2a;         /* Border color */
--text-secondary: #9ca3af; /* Secondary text */
```

### Adjust Animations
In Framer Motion components, modify transition durations:
```typescript
transition={{ duration: 0.3 }} // Default: 300ms
```

## 🔑 Key Files

### Frontend
- `src/app/page.tsx` - Landing page
- `src/app/login/page.tsx` - Login page
- `src/app/register/page.tsx` - Registration
- `src/app/dashboard/page.tsx` - Main chat interface
- `src/components/` - Reusable UI components

### Backend
- `src/app/api/auth/` - Authentication endpoints
- `src/app/api/chats/` - Chat management
- `src/app/api/messages/` - Message operations
- `src/app/api/users/` - User endpoints

### Database
- `src/db/schema.ts` - Table definitions
- `src/db/index.ts` - Database connection

### State Management
- `src/store/authStore.ts` - Authentication state
- `src/store/chatStore.ts` - Chat/message state

## 🧪 Testing

### Test Registration
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "nickname": "johndoe",
    "email": "john@example.com",
    "dateOfBirth": "2000-01-15",
    "password": "SecurePass123!",
    "confirmPassword": "SecurePass123!"
  }'
```

### Test Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePass123!"
  }'
```

### Test Protected Endpoint
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:3000/api/users/me
```

## 📦 Dependencies Overview

### Core
- **next** - React framework
- **react** - UI library
- **typescript** - Type safety

### UI/Styling
- **tailwindcss** - Utility CSS framework
- **framer-motion** - Smooth animations
- **@tailwindcss/postcss** - PostCSS support

### State & Data
- **zustand** - Lightweight state management
- **drizzle-orm** - Type-safe ORM
- **pg** - PostgreSQL driver
- **zod** - Runtime validation

### Security
- **bcrypt** - Password hashing
- **jsonwebtoken** - JWT authentication

### Real-time
- **socket.io-client** - WebSocket communication

## 🔐 Security Best Practices

1. **Environment Variables**
   - Never commit `.env` files
   - Use strong JWT secrets
   - Rotate secrets regularly

2. **Passwords**
   - Enforce strong password requirements
   - Hash with bcrypt (10+ rounds)
   - Don't log passwords

3. **Authentication**
   - Use HTTPS in production
   - Implement CSRF protection
   - Set secure cookie flags
   - Regular token rotation

4. **Data**
   - Validate all inputs
   - Sanitize user content
   - Use parameterized queries
   - Enable CORS selectively

## 🐛 Debugging

### Enable Debug Logging
```typescript
// In any component
import { useAuthStore } from "@/store/authStore";

const store = useAuthStore();
console.log('Auth state:', store);
```

### Check Database
```bash
# Connect to local DB
psql postgresql://user:password@localhost:5432/blt_messenger

# List tables
\dt

# View schema
\d+ users

# Check data
SELECT * FROM users;
```

### Browser DevTools
- **Console**: Check for errors
- **Network**: Monitor API calls
- **Application**: View stored tokens
- **Performance**: Check animations

## 📱 Device Testing

### Mobile
```bash
# Get local IP
ifconfig | grep inet

# Access from mobile
http://YOUR_IP:3000
```

### Responsive Design
- Desktop: Full-featured UI
- Tablet: Optimized layout
- Mobile: Compact interface

## 🚦 Common Issues

### "Database connection failed"
```bash
# Check PostgreSQL is running
psql -U postgres -c "SELECT 1;"

# Verify DATABASE_URL
echo $DATABASE_URL
```

### "Token expired"
- Check JWT_SECRET is set
- Verify token format: `Bearer <token>`

### "Port 3000 already in use"
```bash
# Find process
lsof -i :3000

# Kill process
kill -9 <PID>

# Or use different port
PORT=3001 npm run dev
```

### "Styles not loading"
- Clear Next.js cache: `rm -rf .next`
- Rebuild: `npm run build`
- Restart dev server

## 📚 Learning Resources

### Next.js
- [Next.js Docs](https://nextjs.org/docs)
- [App Router Guide](https://nextjs.org/docs/app)

### React
- [React Docs](https://react.dev)
- [Hooks Guide](https://react.dev/reference/react)

### TailwindCSS
- [Tailwind Docs](https://tailwindcss.com/docs)
- [Component Examples](https://tailwindcss.com/docs/components)

### Database
- [Drizzle ORM](https://orm.drizzle.team)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)

### Animation
- [Framer Motion](https://www.framer.com/motion)

## 🎯 Next Steps

1. **Customize UI** - Modify colors and components
2. **Add Features** - Implement real-time messaging
3. **Deploy** - Follow DEPLOYMENT.md guide
4. **Scale** - Set up database backups
5. **Monitor** - Add error tracking (Sentry)

## 🤝 Contributing

1. Create feature branch
2. Make changes
3. Test thoroughly
4. Submit pull request

## 💬 Support

Need help? Check:
1. README.md - Full documentation
2. API.md - API reference
3. DEPLOYMENT.md - Deployment guide
4. GitHub Issues - Common problems

## 📝 Project Structure

```
blt-messenger/
├── src/
│   ├── app/          # Pages and API routes
│   ├── components/   # React components
│   ├── db/          # Database setup
│   ├── lib/         # Utilities and helpers
│   └── store/       # State management
├── public/          # Static assets
├── docs/            # Documentation
├── .env.example     # Environment template
├── package.json     # Dependencies
├── tsconfig.json    # TypeScript config
└── README.md        # Full documentation
```

## 🎓 Learning Path

### Beginner
1. Understand the UI layout
2. Explore components folder
3. Test registration/login
4. Read API documentation

### Intermediate
1. Understand state management
2. Learn database schema
3. Implement new API endpoint
4. Add new UI component

### Advanced
1. Real-time WebSocket implementation
2. Database optimization
3. Performance monitoring
4. Security hardening

## 🚀 Performance Tips

1. **Use Production Build**
   ```bash
   npm run build && npm start
   ```

2. **Enable Caching**
   - Cache API responses
   - Use Next.js ISR

3. **Optimize Images**
   - Use Next.js Image component
   - Compress before upload

4. **Monitor Performance**
   - Use browser DevTools
   - Check Network tab
   - Profile with Node

## 🔄 Workflow

### Daily Development
```bash
# Start dev server
npm run dev

# Watch for changes (auto-reload)
# Make code changes
# Test in browser

# When done
npm run build  # Check for build errors
npm exec tsc -- --noEmit  # Type check
```

### Before Commit
```bash
# Run type check
npm exec tsc -- --noEmit

# Build test
npm run build

# Clean up
git status
git add .
git commit -m "feature: add new feature"
```

---

Happy coding! 🎉

Questions? Check the full documentation in README.md
