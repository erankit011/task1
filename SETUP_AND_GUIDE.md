# Full-Stack Authentication System - Tech Stack & Features

## 🏗️ Architecture Overview

### Backend (Node.js + Express)
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB
- **Port:** 5000

### Frontend (React + Vite)
- **Framework:** React 19
- **Build Tool:** Vite
- **Router:** React Router v7
- **Port:** 5173

---

## 📦 Backend Dependencies

### Core
- **express** - Web framework
- **mongoose** - MongoDB ODM
- **cors** - Cross-origin requests
- **dotenv** - Environment variables

### Authentication & Security
- **jsonwebtoken (JWT)** - Token generation & verification
- **bcrypt** - Password hashing

### Email
- **nodemailer** - Email verification service

---

## 📦 Frontend Dependencies

### Core
- **react** - UI library
- **react-dom** - React rendering
- **react-router-dom** - Client-side routing

### Styling
- **tailwindcss** - Utility-first CSS
- **@tailwindcss/vite** - Vite plugin for Tailwind

### HTTP
- **axios** - API requests

### Icons
- **lucide-react** - Icon library

---

## 🔐 Authentication Flow

### Registration
1. User enters name, email, password
2. Password hashed with bcrypt
3. User created in MongoDB
4. Verification token generated (24-hour expiry)
5. Verification email sent via Nodemailer
6. User redirected to login

### Email Verification
1. User clicks verification link in email
2. Token validated against database
3. User marked as verified
4. Token deleted from database
5. User redirected to login

### Login
1. User enters email & password
2. User found in database
3. Password compared with hash
4. Email verification checked
5. JWT token generated (1-hour expiry)
6. Token returned with "Bearer" prefix
7. User redirected to profile

### Session Management
1. Token stored in localStorage
2. Token sent in Authorization header
3. Backend validates token on protected routes
4. User stays logged in on page refresh
5. Logout removes token from localStorage

---

## 🛣️ API Routes

### Authentication Routes (`/api`)
- `POST /register` - User registration
- `POST /login` - User login
- `GET /verify/:token` - Email verification

### User Routes (`/api`)
- `GET /profile` - Get user profile (protected)

---

## 🔒 Security Features

### Password Security
- Bcrypt hashing with salt rounds
- Minimum 6 characters required
- Never stored in plain text

### Token Security
- JWT with 1-hour expiry
- Bearer token format
- Validated on every protected request
- Automatic logout on token expiry

### Email Verification
- 24-hour token expiry
- One-time use tokens
- Tokens deleted after verification

### CORS
- Multiple localhost ports allowed (5173, 5174, 5175)
- Credentials enabled
- Configurable via environment

### Environment Variables
- Sensitive data in `.env`
- `.env` in `.gitignore`
- `.env.example` for reference

---

## 📄 Frontend Pages

### Login Page
- Email & password validation
- Password show/hide toggle
- Form validation with error messages
- Redirect to register for new users
- Redirect to profile if already logged in

### Register Page
- Name, email, password fields
- Form validation (min 2 chars name, valid email, min 6 chars password)
- Password show/hide toggle
- Success message after registration
- Redirect to login for existing users
- Redirect to profile if already logged in

### Email Verification Page
- Automatic token verification
- Success message with redirect to login
- Error handling with retry option
- Redirect to login on verification error

### Profile Page
- User avatar with initials
- User name & email display
- Verified badge
- Logout button
- Error handling with retry
- Session persistence on page refresh
- Stays on profile page if API fails (unless token invalid)

---

## 🎨 UI/UX Features

### Design
- Tailwind CSS v4 for styling
- Gray background with white cards
- Black buttons with hover effects
- Responsive design
- Clean, minimal interface

### Components
- ErrorMessage - Error display
- LoadingSpinner - Loading state
- ProtectedRoute - Route protection
- useAuth Hook - Authentication state

### Form Validation
- Real-time validation
- Error messages below fields
- Red borders on invalid inputs
- Errors clear on user input
- Submit button disabled during submission

### Icons
- lucide-react for all icons
- Eye/EyeOff for password toggle
- UserCircle for profile avatar
- LogOut for logout button
- User & Mail for profile info

---

## 🔄 Session Persistence

### On Page Refresh
- Token checked from localStorage
- If token exists → redirect to profile
- If no token → redirect to login

### On New Tab
- Token checked from localStorage
- If token exists → direct profile access
- If no token → direct login access

### API Failure Handling
- If data loaded successfully → show error, stay on page
- If data never loaded → show error with retry
- If 401 error on initial load → logout & redirect to login
- If 401 error after data loaded → show error, stay on page

---

## 📁 Project Structure

```
backend/
├── config/
│   └── db.js                 # MongoDB connection
├── controllers/
│   ├── auth.controller.js    # Auth logic
│   └── user.controller.js    # User logic
├── middleware/
│   ├── auth.middleware.js    # JWT verification
│   └── error.handler.js      # Error handling
├── models/
│   ├── user.model.js         # User schema
│   └── verification.token.js # Token schema
├── routes/
│   ├── auth.routes.js        # Auth endpoints
│   └── user.routes.js        # User endpoints
├── utils/
│   ├── token.generator.js    # JWT & token generation
│   └── mail.service.js       # Email service
├── .env                      # Environment variables
├── .env.example              # Example env file
├── .gitignore                # Git ignore rules
├── package.json              # Dependencies
└── server.js                 # Express app

frontend/
├── src/
│   ├── api/
│   │   └── api.js            # Axios instance
│   ├── components/
│   │   ├── ErrorMessage.jsx  # Error display
│   │   ├── LoadingSpinner.jsx# Loading state
│   │   └── ProtectedRoute.jsx# Route protection
│   ├── hooks/
│   │   └── useAuth.js        # Auth hook
│   ├── pages/
│   │   ├── Login.jsx         # Login page
│   │   ├── Register.jsx      # Register page
│   │   ├── Profile.jsx       # Profile page
│   │   └── VerifyEmail.jsx   # Verification page
│   ├── App.jsx               # Main app
│   ├── main.jsx              # Entry point
│   └── index.css             # Global styles
├── .gitignore                # Git ignore rules
├── package.json              # Dependencies
└── vite.config.js            # Vite config
```

---

## 🚀 Getting Started

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Update .env with your values
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### Environment Variables
- `PORT` - Backend port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT
- `JWT_EXPIRES_IN` - Token expiry time
- `EMAIL_USER` - Gmail address for sending emails
- `EMAIL_PASSWORD` - Gmail app password
- `FRONTEND_URL` - Frontend URL for email links

---

## ✅ Features Implemented

- ✅ User registration with validation
- ✅ Email verification with 24-hour tokens
- ✅ Secure login with JWT
- ✅ Password hashing with bcrypt
- ✅ Protected routes
- ✅ Session persistence
- ✅ Form validation
- ✅ Error handling
- ✅ Responsive UI
- ✅ CORS configuration
- ✅ Environment variables
- ✅ Git ignore setup

---

## 🔧 Technologies Used

| Category | Technology |
|----------|-----------|
| Backend Runtime | Node.js |
| Backend Framework | Express.js |
| Database | MongoDB |
| Authentication | JWT + Bcrypt |
| Email | Nodemailer |
| Frontend Framework | React 19 |
| Build Tool | Vite |
| Routing | React Router v7 |
| Styling | Tailwind CSS v4 |
| HTTP Client | Axios |
| Icons | Lucide React |

---

## 🚀 Quick Start - Clone & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or Atlas)
- Gmail account (for email verification)

### Step 1: Clone Repository
```bash
git clone <repository-url>
cd <project-folder>
```

### Step 2: Backend Setup
```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file from example
cp .env.example .env

# Update .env with your values
# - MONGODB_URI: Your MongoDB connection string
# - JWT_SECRET: Any random string for JWT signing
# - EMAIL_USER: Your Gmail address
# - EMAIL_PASSWORD: Your Gmail app password
# - FRONTEND_URL: http://localhost:5173 (for development)

# Start backend server
npm run dev
# Server will run on http://localhost:5000
```

### Step 3: Frontend Setup
```bash
# Navigate to frontend (in new terminal)
cd frontend

# Install dependencies
npm install

# Start frontend development server
npm run dev
# Frontend will run on http://localhost:5173
```

### Step 4: Test the Application
1. Open browser: `http://localhost:5173`
2. Click "Sign up" to register
3. Check email for verification link
4. Click verification link
5. Login with your credentials
6. View profile page

---

## 📧 Gmail Setup for Email Verification

### Generate Gmail App Password
1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Enable 2-Factor Authentication
3. Go to App passwords
4. Select "Mail" and "Windows Computer"
5. Copy the generated password
6. Paste in `.env` as `EMAIL_PASSWORD`

### Alternative: Use Your Gmail Password
- If 2FA not enabled, you can use your Gmail password directly
- Not recommended for production

---

## 🗄️ MongoDB Setup

### Option 1: Local MongoDB
```bash
# Install MongoDB Community Edition
# Start MongoDB service
mongod

# Connection string in .env:
MONGODB_URI=mongodb://localhost:27017/Task1
```

### Option 2: MongoDB Atlas (Cloud)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free account
3. Create cluster
4. Get connection string
5. Paste in `.env` as `MONGODB_URI`

---

## 🔧 Environment Variables Explained

```env
# Server port (default: 5000)
PORT=5000

# Development or production
NODE_ENV=development

# MongoDB connection string
MONGODB_URI=mongodb://localhost:27017/Task1

# JWT secret key (use any random string)
JWT_SECRET=your-secret-key-here-change-in-production

# JWT token expiry time
JWT_EXPIRES_IN=1h

# Gmail credentials for sending emails
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password

# Frontend URL for email verification links
FRONTEND_URL=http://localhost:5173
```

---

## 📝 Common Issues & Solutions

### Issue: "Cannot find module 'express'"
**Solution:**
```bash
cd backend
npm install
```

### Issue: "MongoDB connection failed"
**Solution:**
- Check MongoDB is running
- Verify MONGODB_URI in .env
- Check internet connection (if using Atlas)

### Issue: "Email not sending"
**Solution:**
- Verify EMAIL_USER and EMAIL_PASSWORD in .env
- Check Gmail app password (not regular password)
- Enable "Less secure app access" if needed

### Issue: "CORS error"
**Solution:**
- Ensure backend is running on port 5000
- Ensure frontend is running on port 5173
- Check CORS configuration in backend/server.js

### Issue: "Token not working"
**Solution:**
- Clear localStorage in browser
- Logout and login again
- Check JWT_SECRET in .env

---

## 🧪 Testing the API

### Using Postman or cURL

#### Register
```bash
curl -X POST http://localhost:5000/api/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

#### Login
```bash
curl -X POST http://localhost:5000/api/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

#### Get Profile (with token)
```bash
curl -X GET http://localhost:5000/api/profile \
  -H "Authorization: Bearer <your-token-here>"
```

---

## 📦 Build for Production

### Backend
```bash
cd backend
npm run start
# Server will run on configured PORT
```

### Frontend
```bash
cd frontend
npm run build
# Creates optimized build in dist/ folder
npm run preview
# Preview production build locally
```

---

## 🔐 Security Checklist Before Deployment

- [ ] Change JWT_SECRET to a strong random string
- [ ] Use MongoDB Atlas (not local MongoDB)
- [ ] Enable HTTPS
- [ ] Update FRONTEND_URL to production URL
- [ ] Use environment-specific .env files
- [ ] Never commit .env file
- [ ] Enable CORS only for your domain
- [ ] Use strong Gmail app password
- [ ] Update NODE_ENV to production
- [ ] Set up proper error logging
- [ ] Enable rate limiting
- [ ] Use HTTPS for email links

---

## 📚 Useful Commands

### Backend
```bash
npm run dev      # Start development server
npm run start    # Start production server
npm test         # Run tests (if configured)
```

### Frontend
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

---

## 📄 License

This project is open source and available under the MIT License.

---

## 💬 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review the code comments
3. Check MongoDB and Gmail configurations
4. Ensure all dependencies are installed

---

## 🎉 You're All Set!

Your full-stack authentication system is ready to use. Happy coding!
