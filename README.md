# Education Platform

A modern educational platform with video chapters and documents, built with React, TypeScript, Node.js, and PostgreSQL.

## Features

- 🎥 Video playback with resume functionality
- 📄 Document viewing and downloading
- 👥 User authentication (Student, Instructor, Admin roles)
- 📊 Progress tracking per chapter
- 🎨 Modern, responsive UI with Tailwind CSS
- 🔒 Secure API with JWT authentication
- 📱 Mobile-friendly design

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite for fast development
- Tailwind CSS for styling
- React Router for navigation
- Zustand for state management
- React Query for data fetching
- Video.js for video playback

### Backend
- Node.js with Express
- TypeScript
- PostgreSQL database
- JWT authentication
- bcrypt for password hashing

## Prerequisites

- Node.js v22.12.0 (64-bit) or higher
- npm 10+ (comes with Node.js 22)
- PostgreSQL 12+
- Git

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
# Install root dependencies
npm install

# Install all workspace dependencies
npm run install:all
```

### 2. Database Setup

1. Create a PostgreSQL database:
```bash
createdb education_platform
```

2. Run the schema:
```bash
psql -d education_platform -f database/schema.sql
```

### 3. Backend Configuration

1. Copy the example environment file:
```bash
cd backend
cp .env.example .env
```

2. Update `.env` with your database credentials:
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=education_platform
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your-super-secret-jwt-key
```

### 4. Run the Application

#### Development Mode (runs both frontend and backend)

```bash
npm run dev
```

This will start:
- Frontend on http://localhost:3000
- Backend on http://localhost:5000

#### Or run separately:

```bash
# Frontend only
npm run dev:frontend

# Backend only
npm run dev:backend
```

## Project Structure

```
education-platform/
├── frontend/           # React frontend application
│   ├── src/
│   │   ├── components/ # Reusable components
│   │   ├── pages/     # Page components
│   │   ├── store/     # State management
│   │   └── lib/       # Utilities and API client
│   └── ...
├── backend/           # Express backend API
│   ├── src/
│   │   ├── routes/    # API routes
│   │   ├── middleware/# Middleware functions
│   │   └── db/        # Database connection
│   └── ...
├── database/          # Database schema
│   └── schema.sql
└── ...
```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new account
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user (protected)

### Courses
- `GET /api/courses` - List all published courses
- `GET /api/courses/:slug` - Get course details
- `POST /api/courses` - Create course (instructor/admin only)

### Chapters
- `GET /api/chapters/:id` - Get chapter details
- `GET /api/chapters/:id/progress` - Get user progress (protected)
- `POST /api/chapters/:id/progress` - Update progress (protected)

### Uploads
- `POST /api/uploads/signed-url` - Get signed upload URL (instructor/admin only)

## Next Steps

1. **Video Streaming Integration**: Integrate with Mux, Cloudflare Stream, or AWS MediaConvert
2. **File Storage**: Set up S3, Supabase Storage, or Cloudflare R2 for document storage
3. **Video Upload Flow**: Implement the complete upload workflow with encoding
4. **Search**: Add Algolia or ElasticSearch for course and transcript search
5. **Comments/Q&A**: Add discussion features per chapter
6. **Quizzes**: Implement quiz functionality
7. **Payments**: Integrate Stripe for course payments
8. **Analytics**: Add instructor and admin analytics dashboards

## Development Roadmap

### Sprint 0 (Days 0-3) ✅
- [x] Project setup
- [x] Authentication
- [x] Basic course listing

### Sprint 1 (Days 4-10)
- [ ] Course detail page
- [ ] Document upload flow
- [ ] Document viewer

### Sprint 2 (Days 11-18)
- [ ] Video provider integration
- [ ] Video upload flow
- [ ] Progress tracking

### Sprint 3 (Days 19-26)
- [ ] Testing
- [ ] Captions/transcripts
- [ ] Search functionality

### Sprint 4 (Days 27-35)
- [ ] Comments/Q&A
- [ ] Quizzes
- [ ] Payments
- [ ] Analytics

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT

