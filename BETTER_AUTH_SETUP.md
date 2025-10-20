# Better Auth Setup Guide

This guide will help you set up Better Auth with Prisma and PostgreSQL for your Next.js application.

## 🚀 Quick Setup

### 1. Install Dependencies
```bash
npm install better-auth prisma @prisma/client pg @types/pg
npm install -D prisma
```

### 2. Environment Variables
Create a `.env` file in your project root with the following variables:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/your_database_name"

# Better Auth
BETTER_AUTH_SECRET="your-secret-key-here"
BETTER_AUTH_URL="http://localhost:3000"

# OAuth Providers (Optional)
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
GITHUB_CLIENT_ID="your-github-client-id"
GITHUB_CLIENT_SECRET="your-github-client-secret"

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 3. Database Setup
```bash
# Generate Prisma client
npx prisma generate

# Run database migration
npx prisma migrate dev --name init
```

### 4. OAuth Setup (Optional)

#### Google OAuth
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URIs: `http://localhost:3000/api/auth/callback/google`

#### GitHub OAuth
1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Create a new OAuth App
3. Set Authorization callback URL: `http://localhost:3000/api/auth/callback/github`

## 📁 File Structure

```
src/
├── lib/
│   ├── auth.ts              # Better Auth configuration
│   └── prisma.ts           # Prisma client
├── hooks/
│   └── use-auth.ts         # Better Auth React hooks
├── components/
│   └── auth/
│       ├── better-auth-login-form.tsx
│       ├── better-auth-register-form.tsx
│       └── better-auth-route-guard.tsx
└── app/
    ├── api/
    │   └── auth/
    │       └── [...all]/
    │           └── route.ts
    ├── login/
    │   └── page.tsx
    ├── register/
    │   └── page.tsx
    └── dashboard/
        └── page.tsx
```

## 🔧 Features

### Authentication Methods
- ✅ Email/Password authentication
- ✅ Google OAuth
- ✅ GitHub OAuth
- ✅ Role-based access control
- ✅ Session management
- ✅ Email verification

### Database Models
- **User**: Core user information with roles
- **Account**: OAuth provider accounts
- **Session**: User sessions
- **VerificationToken**: Email verification
- **UserProfile**: Extended user profile
- **Organization**: Organization management
- **Product**: Product catalog

### User Roles
- `ADMIN`: Full system access
- `HR`: Human resources access
- `EMPLOYEE`: Employee access
- `USER`: Basic user access

## 🎯 Usage Examples

### Login Component
```tsx
import { signIn, useSession } from '@/hooks/use-auth';

function LoginForm() {
  const { data: session } = useSession();
  
  const handleLogin = async () => {
    await signIn.email({
      email: 'user@example.com',
      password: 'password'
    });
  };
}
```

### Route Protection
```tsx
import BetterAuthRouteGuard from '@/components/auth/better-auth-route-guard';

function ProtectedPage() {
  return (
    <BetterAuthRouteGuard requireAuth={true} requireRole={['ADMIN', 'HR']}>
      <div>Protected content</div>
    </BetterAuthRouteGuard>
  );
}
```

### Social Login
```tsx
// Google Login
await signIn.social({
  provider: 'google',
  callbackURL: '/dashboard'
});

// GitHub Login
await signIn.social({
  provider: 'github',
  callbackURL: '/dashboard'
});
```

## 🚨 Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Check your `DATABASE_URL` in `.env`
   - Ensure PostgreSQL is running
   - Verify database exists

2. **OAuth Not Working**
   - Check OAuth credentials in `.env`
   - Verify redirect URIs match exactly
   - Ensure OAuth apps are properly configured

3. **Session Not Persisting**
   - Check `BETTER_AUTH_SECRET` is set
   - Verify `BETTER_AUTH_URL` matches your app URL
   - Check browser cookies are enabled

### Development Tips

- Use `npx prisma studio` to view your database
- Check browser network tab for auth API calls
- Use `console.log` to debug session data
- Test with different user roles

## 📚 Documentation

- [Better Auth Documentation](https://better-auth.com)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Next.js Documentation](https://nextjs.org/docs)

## 🆘 Support

If you encounter issues:
1. Check the console for error messages
2. Verify all environment variables are set
3. Ensure database is accessible
4. Test OAuth providers individually
