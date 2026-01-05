# Employee Management System - Backend API

A robust RESTful API built with Node.js, Express, and MongoDB for managing employee data with authentication and file uploads.

---

## 📋 **Table of Contents**

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Project Structure](#project-structure)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Database Schema](#database-schema)
- [Authentication](#authentication)
- [File Upload](#file-upload)
- [Error Handling](#error-handling)
- [Security](#security)
- [Testing](#testing)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)

---

## ✨ **Features**

### Authentication & Authorization
- ✅ JWT-based authentication
- ✅ Password hashing with bcrypt
- ✅ Protected routes with middleware
- ✅ Token expiration (7 days)
- ✅ User registration and login

### Employee Management
- ✅ CRUD operations for employees
- ✅ Auto-generated employee IDs (EMP-YYYY-XXXX)
- ✅ Profile image upload with validation
- ✅ Search by name or employee ID
- ✅ Filter by gender and active status
- ✅ Pagination support
- ✅ Employee statistics and analytics
- ✅ Age validation (18-100 years)

### File Management
- ✅ Profile image upload using Multer
- ✅ File type validation (JPG, PNG, GIF, WebP)
- ✅ File size limit (5MB)
- ✅ Automatic file cleanup on delete/update
- ✅ Unique filename generation

### Data Validation
- ✅ Schema validation with Mongoose
- ✅ Required field validation
- ✅ Email format validation
- ✅ Age range validation
- ✅ Enum validation for gender

### API Features
- ✅ RESTful endpoints
- ✅ CORS enabled
- ✅ Error handling middleware
- ✅ Standardized response format
- ✅ Request logging
- ✅ Health check endpoint

---

## 🛠️ **Tech Stack**

### Core
- **Node.js 18+** - JavaScript runtime
- **Express.js 4.18** - Web framework
- **JavaScript ES6+** - Modern JavaScript with ES Modules

### Database
- **MongoDB 6.0+** - NoSQL database
- **Mongoose 8.0** - MongoDB ODM

### Authentication
- **JWT (jsonwebtoken 9.0)** - Token-based auth
- **bcryptjs 2.4** - Password hashing

### File Upload
- **Multer 1.4** - Multipart form data handling

### Other
- **CORS 2.8** - Cross-Origin Resource Sharing
- **dotenv 16.3** - Environment variables
- **nodemon 3.0** - Development auto-reload

---

## 📋 **Prerequisites**

Before you begin, ensure you have installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v6.0 or higher) - [Download](https://www.mongodb.com/try/download/community)
  - OR use **MongoDB Atlas** (cloud) - [Sign up](https://www.mongodb.com/cloud/atlas)
- **npm** (v9 or higher) - Comes with Node.js
- **Git** - [Download](https://git-scm.com/)

---

## 🚀 **Installation**

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd employee-management-system/backend
```

### Step 2: Install Dependencies

```bash
npm install
```

This installs:
- express
- mongoose
- cors
- dotenv
- multer
- bcryptjs
- jsonwebtoken
- nodemon (dev dependency)

### Step 3: Configure Environment Variables

Create a `.env` file in the backend root directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/employee_management

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# Client Configuration (for CORS)
CLIENT_URL=http://localhost:5173
```

**Important:** Change `JWT_SECRET` to a strong random string in production!

### Step 4: Start MongoDB

**Option 1: Local MongoDB**
```bash
# Start MongoDB service
mongod

# Or on Windows (as service)
net start MongoDB
```

**Option 2: MongoDB Atlas**
- Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Create a cluster
- Get connection string
- Update `MONGODB_URI` in `.env`

Example Atlas URI:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/employee_management?retryWrites=true&w=majority
```

### Step 5: Create Upload Directory

```bash
mkdir uploads
```

Or it will be created automatically on first upload.

### Step 6: Start the Server

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

If successful, you'll see:
```
✅ MongoDB Connected Successfully
🚀 Server running on port 5000
📡 Environment: development
🌐 API: http://localhost:5000/api
```

---

## 📁 **Project Structure**

```
backend/
├── src/
│   ├── config/
│   │   └── database.js          # MongoDB connection
│   ├── models/
│   │   ├── User.js              # User model (authentication)
│   │   └── Employee.js          # Employee model
│   ├── routes/
│   │   ├── auth.routes.js       # Authentication routes
│   │   └── employee.routes.js   # Employee CRUD routes
│   ├── controllers/
│   │   ├── auth.controller.js   # Auth logic (login, register)
│   │   └── employee.controller.js # Employee CRUD logic
│   ├── middleware/
│   │   └── auth.middleware.js   # JWT authentication
│   ├── utils/
│   │   ├── response.js          # Standardized API responses
│   │   └── asyncHandler.js      # Async error wrapper
│   └── server.js                # Express app setup
├── uploads/                     # Uploaded profile images
├── .env                         # Environment variables
├── .gitignore                   # Git ignore file
├── package.json                 # Dependencies and scripts
└── README.md                    # This file
```

---

## ⚙️ **Configuration**

### Environment Variables

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `PORT` | Server port | 5000 | No |
| `NODE_ENV` | Environment | development | No |
| `MONGODB_URI` | MongoDB connection string | mongodb://localhost:27017/employee_management | Yes |
| `JWT_SECRET` | Secret key for JWT | - | Yes |
| `CLIENT_URL` | Frontend URL (CORS) | http://localhost:5173 | No |

### Database Configuration

**Connection Options:**
- Auto-reconnect enabled
- Connection pooling
- Error event handling
- Disconnect event handling

### CORS Configuration

```javascript
cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
})
```

Allows requests from frontend domain only.

---

## 🎮 **Running the Application**

### Development Mode

```bash
npm run dev
```

- Runs with nodemon
- Auto-restarts on file changes
- Shows detailed error messages
- Runs on port 5000 (configurable)

### Production Mode

```bash
npm start
```

- Runs with Node.js
- No auto-restart
- Optimized for performance
- Set `NODE_ENV=production` in `.env`

### Health Check

Test if server is running:

```bash
curl http://localhost:5000/api/health
```

Response:
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-01-04T10:30:00.000Z"
}
```

---

## 📡 **API Documentation**

### Base URL

```
http://localhost:5000/api
```

### Response Format

**Success Response:**
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { /* response data */ }
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error message",
  "error": { /* error details (dev only) */ }
}
```

---

### Authentication Endpoints

#### 1. Register User

**POST** `/api/auth/register`

Creates a new user account.

**Request Body:**
```json
{
  "email": "admin@test.com",
  "password": "admin123",
  "name": "Admin User"
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "65a1b2c3d4e5f6g7h8i9j0k1",
      "email": "admin@test.com",
      "name": "Admin User"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Validation:**
- Email: Valid format, unique
- Password: Minimum 6 characters
- Name: Required

---

#### 2. Login User

**POST** `/api/auth/login`

Authenticates user and returns JWT token.

**Request Body:**
```json
{
  "email": "admin@test.com",
  "password": "admin123"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "65a1b2c3d4e5f6g7h8i9j0k1",
      "email": "admin@test.com",
      "name": "Admin User"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Responses:**
- `400` - Missing email or password
- `401` - Invalid credentials

---

#### 3. Get Current User

**GET** `/api/auth/me`

Returns currently authenticated user information.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "User fetched successfully",
  "data": {
    "id": "65a1b2c3d4e5f6g7h8i9j0k1",
    "email": "admin@test.com",
    "name": "Admin User"
  }
}
```

**Error Responses:**
- `401` - No token provided / Invalid token / Token expired

---

### Employee Endpoints

All employee endpoints require authentication (`Authorization: Bearer <token>`).

---

#### 1. Get All Employees

**GET** `/api/employees`

Fetches employees with optional search, filters, and pagination.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Query Parameters:**

| Parameter | Type | Description | Example |
|-----------|------|-------------|---------|
| `search` | string | Search by name or ID | ?search=john |
| `gender` | string | Filter by gender | ?gender=Male |
| `isActive` | string | Filter by status | ?isActive=true |
| `page` | number | Page number | ?page=1 |
| `limit` | number | Items per page | ?limit=10 |

**Example Request:**
```
GET /api/employees?search=john&gender=Male&isActive=true&page=1&limit=10
```

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Employees fetched successfully",
  "data": {
    "employees": [
      {
        "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
        "employeeId": "EMP-2024-0001",
        "fullName": "John Doe",
        "gender": "Male",
        "dateOfBirth": "1990-05-15T00:00:00.000Z",
        "state": "Maharashtra",
        "profileImage": "/uploads/employee-1234567890-123456789.jpg",
        "isActive": true,
        "createdAt": "2024-01-04T10:00:00.000Z",
        "updatedAt": "2024-01-04T10:00:00.000Z"
      }
    ],
    "pagination": {
      "total": 25,
      "page": 1,
      "limit": 10,
      "pages": 3
    }
  }
}
```

---

#### 2. Get Employee Statistics

**GET** `/api/employees/stats`

Returns employee statistics including counts and gender distribution.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Statistics fetched successfully",
  "data": {
    "total": 25,
    "active": 20,
    "inactive": 5,
    "genderStats": [
      { "_id": "Male", "count": 15 },
      { "_id": "Female", "count": 8 },
      { "_id": "Other", "count": 2 }
    ]
  }
}
```

---

#### 3. Get Employee by ID

**GET** `/api/employees/:id`

Fetches a single employee by their MongoDB ID.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Parameters:**
- `id` - MongoDB ObjectId of the employee

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Employee fetched successfully",
  "data": {
    "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
    "employeeId": "EMP-2024-0001",
    "fullName": "John Doe",
    "gender": "Male",
    "dateOfBirth": "1990-05-15T00:00:00.000Z",
    "state": "Maharashtra",
    "profileImage": "/uploads/employee-1234567890-123456789.jpg",
    "isActive": true,
    "createdAt": "2024-01-04T10:00:00.000Z",
    "updatedAt": "2024-01-04T10:00:00.000Z"
  }
}
```

**Error Responses:**
- `404` - Employee not found

---

#### 4. Create Employee

**POST** `/api/employees`

Creates a new employee with optional profile image.

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: multipart/form-data
```

**Request Body (FormData):**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `fullName` | string | Yes | Employee full name |
| `gender` | string | Yes | Male, Female, or Other |
| `dateOfBirth` | string | Yes | ISO date format (YYYY-MM-DD) |
| `state` | string | Yes | Indian state name |
| `profileImage` | file | No | Image file (JPG, PNG, GIF, WebP, max 5MB) |
| `isActive` | boolean | No | Active status (default: true) |

**Example (using cURL):**
```bash
curl -X POST http://localhost:5000/api/employees \
  -H "Authorization: Bearer <token>" \
  -F "fullName=John Doe" \
  -F "gender=Male" \
  -F "dateOfBirth=1990-05-15" \
  -F "state=Maharashtra" \
  -F "isActive=true" \
  -F "profileImage=@/path/to/image.jpg"
```

**Response:** `201 Created`
```json
{
  "success": true,
  "message": "Employee created successfully",
  "data": {
    "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
    "employeeId": "EMP-2024-0001",
    "fullName": "John Doe",
    "gender": "Male",
    "dateOfBirth": "1990-05-15T00:00:00.000Z",
    "state": "Maharashtra",
    "profileImage": "/uploads/employee-1234567890-123456789.jpg",
    "isActive": true,
    "createdAt": "2024-01-04T10:00:00.000Z",
    "updatedAt": "2024-01-04T10:00:00.000Z"
  }
}
```

**Validation:**
- Full Name: 2-100 characters
- Gender: Male, Female, or Other
- Date of Birth: Age must be 18-100 years
- State: Required
- Profile Image: JPG/PNG/GIF/WebP, max 5MB

**Error Responses:**
- `400` - Validation error / Missing required fields / Invalid file type

---

#### 5. Update Employee

**PUT** `/api/employees/:id`

Updates an existing employee. Can update profile image.

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: multipart/form-data
```

**Parameters:**
- `id` - MongoDB ObjectId of the employee

**Request Body (FormData):**
Same as Create Employee (all fields optional except those being updated)

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Employee updated successfully",
  "data": {
    /* Updated employee object */
  }
}
```

**Note:** 
- Old profile image is automatically deleted when new one is uploaded
- If no new image provided, existing image is retained

**Error Responses:**
- `404` - Employee not found
- `400` - Validation error

---

#### 6. Delete Employee

**DELETE** `/api/employees/:id`

Permanently deletes an employee and their profile image.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Parameters:**
- `id` - MongoDB ObjectId of the employee

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Employee deleted successfully",
  "data": null
}
```

**Note:** Profile image is automatically deleted from filesystem.

**Error Responses:**
- `404` - Employee not found

---

## 🗄️ **Database Schema**

### User Model

```javascript
{
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    match: /^\S+@\S+\.\S+$/
  },
  password: {
    type: String,
    required: true,
    minlength: 6,
    select: false  // Not returned in queries by default
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `email`: Unique index

**Hooks:**
- Pre-save: Hash password with bcrypt (salt rounds: 10)

**Methods:**
- `comparePassword(candidatePassword)`: Compare hashed passwords

---

### Employee Model

```javascript
{
  employeeId: {
    type: String,
    required: true,
    unique: true,
    trim: true
    // Auto-generated: EMP-YYYY-XXXX
  },
  fullName: {
    type: String,
    required: true,
    trim: true,
    minlength: 2,
    maxlength: 100
  },
  gender: {
    type: String,
    required: true,
    enum: ['Male', 'Female', 'Other']
  },
  dateOfBirth: {
    type: Date,
    required: true,
    validate: {
      validator: (value) => {
        const age = new Date().getFullYear() - new Date(value).getFullYear();
        return age >= 18 && age <= 100;
      }
    }
  },
  state: {
    type: String,
    required: true,
    trim: true
  },
  profileImage: {
    type: String,
    default: null
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `employeeId`: Unique index
- `fullName`: Text index (for search)
- `isActive`: Regular index

**Hooks:**
- Pre-save: Auto-generate employeeId for new employees

**Employee ID Format:** `EMP-YYYY-XXXX`
- YYYY: Current year
- XXXX: Sequential 4-digit number (padded with zeros)

---

## 🔐 **Authentication**

### JWT Token Structure

```javascript
{
  userId: "65a1b2c3d4e5f6g7h8i9j0k1",
  email: "admin@test.com",
  iat: 1704365400,  // Issued at
  exp: 1704970200   // Expires in 7 days
}
```

### Token Usage

**In Requests:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Token Verification:**
- Checked on all protected routes
- Validates signature with JWT_SECRET
- Checks expiration
- Attaches user info to `req.user`

### Password Security

- Passwords hashed with bcrypt
- Salt rounds: 10
- Never stored or returned in plain text
- Password field excluded from queries by default (`select: false`)

---

## 📤 **File Upload**

### Configuration

**Multer Setup:**
- Storage: Disk storage in `uploads/` folder
- Filename: `employee-{timestamp}-{random}.{ext}`
- File filter: Accept only images
- Size limit: 5MB

### Supported Formats

- JPEG/JPG (`image/jpeg`)
- PNG (`image/png`)
- GIF (`image/gif`)
- WebP (`image/webp`)

### File Validation

**Server-side checks:**
1. File type validation (MIME type)
2. File size limit (5MB)
3. Filename sanitization
4. Unique filename generation

### File Management

**On Upload:**
- Generate unique filename
- Save to `uploads/` folder
- Store relative path in database (`/uploads/filename.jpg`)

**On Update:**
- Delete old image if exists
- Upload new image
- Update database path

**On Delete:**
- Delete employee record
- Delete associated image file

### Accessing Images

Images served statically:
```
http://localhost:5000/uploads/employee-1234567890-123456789.jpg
```

Configuration in `server.js`:
```javascript
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));
```

---

## 🛡️ **Error Handling**

### Global Error Handler

```javascript
app.use((err, req, res, next) => {
  console.error('Global error:', err);
  
  const statusCode = err.statusCode || err.status || 500;
  const message = err.message || 'Internal server error';
  
  res.status(statusCode).json({
    success: false,
    message: message,
    ...(process.env.NODE_ENV === 'development' && { 
      error: err.toString(),
      stack: err.stack 
    }),
  });
});
```

### Async Error Handling

All async routes wrapped with `asyncHandler`:

```javascript
router.post('/', asyncHandler(createEmployee));
```

### Common Error Codes

| Code | Meaning | Example |
|------|---------|---------|
| 400 | Bad Request | Validation error, missing fields |
| 401 | Unauthorized | Invalid/expired token, no token |
| 404 | Not Found | Employee not found |
| 409 | Conflict | User already exists |
| 500 | Server Error | Database error, unexpected error |

### Error Response Format

```json
{
  "success": false,
  "message": "Descriptive error message",
  "error": {  // Only in development
    "details": "Error details",
    "stack": "Stack trace"
  }
}
```

---

## 🔒 **Security**

### Implemented Security Measures

1. **Authentication**
   - JWT tokens with expiration
   - Password hashing with bcrypt
   - Protected routes with middleware

2. **CORS**
   - Restricted to frontend domain
   - Credentials support enabled

3. **Input Validation**
   - Mongoose schema validation
   - File type and size validation
   - SQL injection prevention (using Mongoose)

4. **Error Handling**
   - No sensitive info in production errors
   - Proper error status codes
   - Logged for debugging

5. **File Upload Security**
   - Type validation
   - Size limits
   - Unique filenames
   - No executable files allowed

### Security Best Practices

✅ **Implemented:**
- Environment variables for secrets
- Password hashing
- JWT authentication
- Input validation
- CORS configuration
- Error handling

⚠️ **Additional Recommendations for Production:**

1. **Rate Limiting**
```bash
npm install express-rate-limit
```

2. **Helmet (Security Headers)**
```bash
npm install helmet
```

3. **MongoDB Injection Prevention**
```bash
npm install express-mongo-sanitize
```

4. **XSS Protection**
```bash
npm install xss-clean
```

5. **HTTPS**
- Use HTTPS in production
- Redirect HTTP to HTTPS

6. **Environment Variables**
- Never commit `.env` to Git
- Use strong JWT_SECRET
- Different secrets for dev/prod

---

## 🧪 **Testing**

### Manual Testing

**Using cURL:**

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123","name":"Test User"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'

# Get employees (with token)
curl -X GET http://localhost:5000/api/employees \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Using Postman/Thunder Client:**

1. Import API collection
2. Set environment variables
3. Test all endpoints
4. Verify responses

### Test Checklist

- [ ] User registration
- [ ] User login with correct credentials
- [ ] User login with wrong credentials
- [ ] Access protected route without token
- [ ] Access protected route with invalid token
- [ ] Create employee without image
- [ ] Create employee with image
- [ ] Search employees
- [ ] Filter employees
- [ ] Update employee
- [ ] Delete employee
- [ ] Get statistics

---

## 🚀 **Deployment**

### Preparation

1. **Set Environment Variables**
```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://...
JWT_SECRET=strong_random_string_here
CLIENT_URL=https://your-frontend-domain.com
```

2. **Database Setup**
- Use MongoDB Atlas for production
- Set up database user with minimal permissions
- Configure IP whitelist

3. **Security Hardening**
- Install security packages (helmet, rate-limit)
- Enable HTTPS
- Set secure cookie options

### Deployment Options

#### Option 1: Heroku

```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create employee-api

# Set environment variables
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_jwt_secret

# Deploy
git push heroku main
```

#### Option 2: DigitalOcean

1. Create Droplet (Ubuntu 22.04)
2. Install Node.js and MongoDB
3. Clone repository
4. Install dependencies
5. Set up PM2 for process management
6. Configure Nginx as reverse proxy
7. Set up SSL with Let's Encrypt

```bash
# Install PM2
npm install -g pm2

# Start app
pm2 start src/server.js --name employee-api

# Save PM2 configuration
pm2 save
pm2 startup
```

#### Option 3: Vercel/Railway

- Connect GitHub repository
- Configure environment variables
- Deploy automatically on push

### Post-Deployment

- [ ] Verify health check endpoint
- [ ] Test authentication flow
- [ ] Test CRUD operations
- [ ] Monitor error logs
- [ ] Set up monitoring (PM2, New Relic, etc.)

---

## 🐛 **Troubleshooting**

### Common Issues

#### 1. MongoDB Connection Failed

**Error:**
```
❌ MongoDB connection failed: MongoServerError: Authentication failed
```

**Solutions:**
- Check `MONGODB_URI` in `.env`
- Verify MongoDB is running (`mongod`)
- Check database user permissions
- Verify network connectivity (Atlas: IP whitelist)

#### 2. Port Already in Use

**Error:**
```
Error: listen EADDRINUSE: address already in use :::5000
```

**Solutions:**
```bash
# Find process using port 5000
lsof -i :5000  # Mac/Linux
netstat -ano | findstr :5000  # Windows

# Kill the process
kill -9 <PID>  # Mac/Linux
taskkill /PID <PID> /F  # Windows

# Or change PORT in .env
PORT=5001
```

#### 3. File Upload Not Working

**Error:**
```
Error: ENOENT: no such file or directory, open 'uploads/...'
```

**Solutions:**
```bash
# Create uploads directory
mkdir uploads

# Check permissions
chmod 755 uploads  # Mac/Linux
```

#### 4. JWT Token Invalid

**Error:**
```
Error: Invalid token
```

**Solutions:**
- Check `JWT_SECRET` is same in `.env`
- Verify token is being sent correctly
- Check token hasn't expired
- Ensure `Bearer ` prefix in Authorization header

#### 5. CORS Error

**Error:**
```
Access to XMLHttpRequest blocked by CORS policy
```

**Solutions:**
- Verify `CLIENT_URL` in `.env`
- Check CORS configuration in `server.js`
- Ensure credentials are being sent

### Debug Mode

Enable detailed logging:

```javascript
// Add to server.js
if (process.env.NODE_ENV === 'development') {
  app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    console.log('Body:', req.body);
    next();
  });
}
```

---

## 📝 **Scripts Reference**

```bash
npm run dev      # Start development server with nodemon
npm start        # Start production server
npm test         # Run tests (if configured)
```

---

