# HR Management System

A comprehensive, enterprise-grade HR management platform built with modern web technologies.

## 🚀 Tech Stack

### **Frontend**
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **State Management**: Zustand + TanStack Query
- **HTTP Client**: Axios
- **Authentication**: Better Auth

### **Backend**
- **API**: Next.js API Routes
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: Better Auth with OAuth
- **Security**: Comprehensive middleware system

### **Development**
- **Package Manager**: npm
- **Linting**: ESLint + TypeScript
- **Code Quality**: Prettier
- **Database**: Prisma Studio

## 🏗️ Architecture

### **Project Structure**

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── dashboard/         # Dashboard pages
│   ├── login/            # Authentication pages
│   └── register/         # Registration pages
├── components/            # React components
│   ├── auth/             # Authentication components
│   ├── dashboard/        # Dashboard components
│   └── ui/               # Reusable UI components
├── hooks/                # Custom React hooks
│   └── api/              # API-related hooks
├── lib/                  # Utility libraries
│   ├── auth.ts           # Authentication configuration
│   ├── api-client.ts     # HTTP client
│   ├── security.ts       # Security utilities
│   └── rate-limiter.ts   # Rate limiting
├── middleware.ts         # Next.js middleware
└── store/                # State management
```

### **API Architecture**

```mermaid
graph TD
    A[Client] --> B[Middleware]
    B --> C[Rate Limiting]
    C --> D[Authentication]
    D --> E[API Routes]
    E --> F[Database]
    F --> G[Response]
    G --> H[Security Headers]
```

## 🛡️ Security Features

### **Authentication & Authorization**
- ✅ **Better Auth**: Modern authentication with OAuth
- ✅ **Session Management**: Secure session handling
- ✅ **Role-Based Access**: Admin, HR, Employee roles
- ✅ **OAuth Providers**: Google, GitHub integration

### **Security Middleware**
- ✅ **Rate Limiting**: Per-endpoint rate limits
- ✅ **IP Blocking**: Dynamic IP blocking
- ✅ **Request Validation**: Size and pattern validation
- ✅ **Security Headers**: CSP, HSTS, XSS protection
- ✅ **CORS Configuration**: Environment-specific origins

### **Data Protection**
- ✅ **Input Sanitization**: XSS and injection prevention
- ✅ **File Upload Security**: Type and size validation
- ✅ **Password Security**: Strength validation
- ✅ **SQL Injection Protection**: Pattern detection

## 🚀 Getting Started

### **Prerequisites**

- Node.js 18+ 
- PostgreSQL database
- npm or yarn

### **Installation**

1. **Clone the repository**
```bash
git clone <repository-url>
cd hr-management-system
```

2. **Install dependencies**
```bash
npm install
```

3. **Environment setup**
```bash
cp .env.example .env.local
```

4. **Configure environment variables**
```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/hr_management"

# Authentication
AUTH_SECRET="your-secret-key"
AUTH_GOOGLE_ID="your-google-client-id"
AUTH_GOOGLE_SECRET="your-google-client-secret"
AUTH_GITHUB_ID="your-github-client-id"
AUTH_GITHUB_SECRET="your-github-client-secret"

# API
NEXT_PUBLIC_API_URL="http://localhost:3000"
```

5. **Database setup**
```bash
# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma db push

# (Optional) Seed database
npx prisma db seed
```

6. **Start development server**
```bash
npm run dev
```

### **Development Commands**

```bash
# Development
npm run dev              # Start development server
npm run build           # Build for production
npm run start           # Start production server

# Database
npx prisma studio       # Open Prisma Studio
npx prisma db push      # Push schema changes
npx prisma generate     # Generate Prisma client

# Code Quality
npm run lint            # Run ESLint
npm run type-check      # Run TypeScript check
npm run format          # Format code with Prettier
```

## 📊 Features

### **Dashboard**
- ✅ **Overview**: Key metrics and statistics
- ✅ **Organizations**: Manage organizations and teams
- ✅ **Users**: User management and role assignment
- ✅ **Analytics**: Performance insights

### **Authentication**
- ✅ **Email/Password**: Traditional login
- ✅ **OAuth**: Google and GitHub integration
- ✅ **Session Management**: Secure session handling
- ✅ **Role-Based Access**: Admin, HR, Employee roles

### **API Management**
- ✅ **RESTful API**: Clean API design
- ✅ **TanStack Query**: Efficient data fetching
- ✅ **Error Handling**: Comprehensive error management
- ✅ **Caching**: Smart caching strategies

### **Security**
- ✅ **Rate Limiting**: Per-endpoint protection
- ✅ **Input Validation**: Comprehensive validation
- ✅ **Security Headers**: Complete security header set
- ✅ **Monitoring**: Health checks and logging

## 🔧 Configuration

### **Rate Limiting**

```typescript
// Configure rate limits
const rateLimits = {
  api: { windowMs: 15 * 60 * 1000, maxRequests: 1000 },
  auth: { windowMs: 15 * 60 * 1000, maxRequests: 10 },
  login: { windowMs: 15 * 60 * 1000, maxRequests: 5 },
};
```

### **Security Headers**

```typescript
// Security headers configuration
const securityHeaders = {
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
  'Content-Security-Policy': "default-src 'self'; script-src 'self'...",
};
```

## 📈 Performance

### **Optimizations**
- ✅ **TanStack Query**: Smart caching and background updates
- ✅ **Code Splitting**: Automatic code splitting
- ✅ **Image Optimization**: Next.js image optimization
- ✅ **Bundle Analysis**: Webpack bundle analyzer

### **Monitoring**
- ✅ **Health Checks**: `/api/health` endpoint
- ✅ **Request Tracking**: Unique request IDs
- ✅ **Error Logging**: Comprehensive error tracking
- ✅ **Performance Metrics**: Response time monitoring

## 🧪 Testing

### **API Testing**
```bash
# Health check
curl http://localhost:3000/api/health

# Authentication
curl -X POST http://localhost:3000/api/auth/signin \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password"}'
```

### **Database Testing**
```bash
# Open Prisma Studio
npx prisma studio

# Reset database
npx prisma db push --force-reset
```

## 🚀 Deployment

### **Production Build**
```bash
npm run build
npm run start
```

### **Environment Variables**
```env
# Production environment
NODE_ENV=production
DATABASE_URL="postgresql://user:password@host:5432/dbname"
AUTH_SECRET="production-secret-key"
NEXT_PUBLIC_API_URL="https://yourdomain.com"
```

### **Docker Deployment**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 📚 Documentation

- [API Documentation](./API_DOCUMENTATION.md)
- [Security & Middleware](./SECURITY_MIDDLEWARE.md)
- [Database Schema](./prisma/schema.prisma)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the API documentation

---

**Built with ❤️ using Next.js, TypeScript, and modern web technologies.**