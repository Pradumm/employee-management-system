# Employee Management System - Frontend

A modern, responsive React.js application for managing employees with a beautiful UI built using Tailwind CSS v4 and Ant Design.

---

## 📋 **Table of Contents**

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Project Structure](#project-structure)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [Building for Production](#building-for-production)
- [Key Components](#key-components)
- [API Integration](#api-integration)
- [Styling Guide](#styling-guide)
- [Troubleshooting](#troubleshooting)

---

## ✨ **Features**

### Authentication
- ✅ Secure login with JWT tokens
- ✅ Protected routes (dashboard accessible only after login)
- ✅ Auto-redirect to login if not authenticated
- ✅ Session persistence using localStorage
- ✅ Clean logout functionality

### Employee Management
- ✅ **Dashboard with Statistics**
  - Total employees count
  - Active vs Inactive employee breakdown
  - Gender distribution statistics
  
- ✅ **Employee Operations**
  - Add new employees with profile images
  - Edit existing employee details
  - Delete employees (with confirmation)
  - Toggle employee active/inactive status
  
- ✅ **Search & Filter**
  - Search by employee name or ID
  - Filter by gender (Male, Female, Other)
  - Filter by status (Active, Inactive)
  - Combined filtering (all filters work together)
  - Debounced search for better performance
  
- ✅ **Image Management**
  - Profile image upload with preview
  - Image validation (type and size)
  - Supported formats: JPG, PNG, GIF, WebP
  - Maximum size: 5MB

- ✅ **Print Functionality**
  - Print employee list with proper formatting
  - Print-optimized CSS styles

### UI/UX
- ✅ Modern, clean design with Tailwind CSS v4
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Loading states for all async operations
- ✅ Empty states with helpful messages
- ✅ Toast notifications for user feedback
- ✅ Smooth animations and transitions
- ✅ Accessible design patterns
- ✅ Custom scrollbar styling

### Form Handling
- ✅ Client-side validation using Formik + Yup
- ✅ Age validation (18-100 years)
- ✅ Real-time error messages
- ✅ Required field indicators
- ✅ Date picker with max date restriction
- ✅ State dropdown (Indian states)

---

## 🛠️ **Tech Stack**

### Core
- **React 18.3** - UI library
- **TypeScript 5.6** - Type safety
- **Vite 6.0** - Build tool and dev server

### Styling
- **Tailwind CSS 4.0** - Utility-first CSS framework
- **Ant Design 5.13** - Component library (Modal, Message)
- **Custom CSS** - Additional styling

### State Management & Routing
- **React Context API** - Global state (authentication)
- **React Router DOM 6.21** - Client-side routing

### Form & Validation
- **Formik 2.4** - Form state management
- **Yup 1.3** - Schema validation

### HTTP & Data
- **Axios 1.6** - HTTP client
- **Day.js 1.11** - Date manipulation

---

## 📋 **Prerequisites**

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (v9 or higher) - Comes with Node.js
- **Git** - [Download](https://git-scm.com/)
- **Backend API** - Running on http://localhost:5000

---

## 🚀 **Installation**

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd employee-management-system/frontend
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages including:
- React and React DOM
- TypeScript
- Tailwind CSS v4 with Vite plugin
- Ant Design
- React Router DOM
- Axios
- Formik & Yup
- Day.js

### Step 3: Configure Environment Variables

Create a `.env` file in the frontend root directory:

```env
VITE_API_URL=http://localhost:5000/api
```

**Environment Variables:**
- `VITE_API_URL` - Backend API base URL (default: http://localhost:5000/api)

### Step 4: Verify Installation

```bash
npm run dev
```

If successful, you'll see:
```
VITE v6.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

---

## 📁 **Project Structure**

```
frontend/
├── public/                      # Static assets
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx      # App header with user info
│   │   │   └── MainLayout.tsx  # Protected layout wrapper
│   │   ├── auth/
│   │   │   └── LoginForm.tsx   # Login form component
│   │   ├── employee/
│   │   │   ├── EmployeeStats.tsx    # Statistics cards
│   │   │   ├── EmployeeFilters.tsx  # Search & filter bar
│   │   │   ├── EmployeeTable.tsx    # Employee data table
│   │   │   └── EmployeeForm.tsx     # Add/Edit form modal
│   │   └── common/
│   │       ├── ImageUpload.tsx      # Image upload component
│   │       ├── ConfirmModal.tsx     # Confirmation dialog
│   │       └── LoadingSpinner.tsx   # Loading indicator
│   ├── pages/
│   │   ├── Login.tsx           # Login page
│   │   └── Dashboard.tsx       # Main dashboard page
│   ├── services/
│   │   ├── api.ts              # Axios configuration
│   │   ├── auth.service.ts     # Authentication API calls
│   │   └── employee.service.ts # Employee API calls
│   ├── types/
│   │   ├── auth.types.ts       # Auth-related types
│   │   └── employee.types.ts   # Employee-related types
│   ├── utils/
│   │   ├── constants.ts        # App constants
│   │   └── helpers.ts          # Utility functions
│   ├── hooks/
│   │   └── useAuth.ts          # Custom auth hook
│   ├── context/
│   │   └── AuthContext.tsx     # Auth context provider
│   ├── App.tsx                 # Main app component
│   ├── main.tsx                # Application entry point
│   └── index.css               # Global styles + Tailwind
├── .env                        # Environment variables
├── vite.config.ts             # Vite configuration
├── tsconfig.json              # TypeScript configuration
└── package.json               # Dependencies and scripts
```

---

## ⚙️ **Configuration**

### Vite Configuration (`vite.config.ts`)

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
})
```

### Tailwind CSS v4 (`src/index.css`)

Tailwind CSS v4 uses a simpler CSS-first approach:

```css
@import "tailwindcss";

@theme {
  --color-primary-500: #3b82f6;
  /* Custom theme variables */
}
```

**No config files needed!** Tailwind v4 doesn't require `tailwind.config.js` or `postcss.config.js`.

---

## 🎮 **Running the Application**

### Development Mode

```bash
npm run dev
```

- Runs on: http://localhost:5173
- Hot Module Replacement (HMR) enabled
- Auto-refreshes on file changes

### Build for Production

```bash
npm run build
```

- Creates optimized production build in `dist/` folder
- Minifies and bundles all assets
- Optimizes images and code

### Preview Production Build

```bash
npm run preview
```

- Serves the production build locally
- Tests production build before deployment

### Type Checking

```bash
npm run type-check
```

- Runs TypeScript compiler in check mode
- Validates types without emitting files

---

## 🔑 **Key Components**

### 1. Authentication Flow

**LoginForm.tsx**
- Handles user login
- Form validation with Formik + Yup
- Displays demo credentials
- Shows loading state during login
- Redirects to dashboard on success

**AuthContext.tsx**
- Manages global auth state
- Stores user info and JWT token
- Provides login/logout functions
- Persists auth state in localStorage

**MainLayout.tsx**
- Protects dashboard routes
- Redirects to login if not authenticated
- Shows loading spinner during auth check

### 2. Dashboard

**Dashboard.tsx**
- Main page after login
- Manages all employee operations
- Handles CRUD operations
- Coordinates between child components

### 3. Employee Components

**EmployeeStats.tsx**
- Displays statistics cards
- Total, Active, Inactive counts
- Loading skeleton states

**EmployeeFilters.tsx**
- Search input (debounced)
- Gender filter dropdown
- Status filter dropdown
- Reset filters button

**EmployeeTable.tsx**
- Displays employee list in table format
- Edit, Delete, Toggle status actions
- Empty state when no employees
- Loading skeleton during fetch

**EmployeeForm.tsx**
- Modal form for Add/Edit
- Profile image upload
- Form validation
- All required fields marked with *
- Date picker with age validation (18+)
- Indian states dropdown

### 4. Common Components

**ImageUpload.tsx**
- File input with preview
- Drag & drop support
- Validation (type, size)
- Remove image functionality

**LoadingSpinner.tsx**
- Reusable loading indicator
- Full screen or inline option

**ConfirmModal.tsx**
- Confirmation dialog utility
- Used for delete operations

---

## 🔌 **API Integration**

### Base Configuration

**api.ts** - Axios instance with:
- Base URL from environment
- Request interceptor (adds JWT token)
- Response interceptor (handles 401 errors)
- Automatic logout on auth failure

### Authentication Endpoints

```typescript
// Login
POST /api/auth/login
Body: { email, password }
Response: { success, data: { user, token } }

// Register
POST /api/auth/register
Body: { email, password, name }
Response: { success, data: { user, token } }

// Get current user
GET /api/auth/me
Headers: Authorization: Bearer <token>
Response: { success, data: user }
```

### Employee Endpoints

```typescript
// Get all employees (with filters)
GET /api/employees?search=&gender=&isActive=&page=1&limit=10
Headers: Authorization: Bearer <token>
Response: { success, data: { employees, pagination } }

// Get statistics
GET /api/employees/stats
Headers: Authorization: Bearer <token>
Response: { success, data: { total, active, inactive, genderStats } }

// Get employee by ID
GET /api/employees/:id
Headers: Authorization: Bearer <token>
Response: { success, data: employee }

// Create employee
POST /api/employees
Headers: Authorization: Bearer <token>, Content-Type: multipart/form-data
Body: FormData (fullName, gender, dateOfBirth, state, profileImage, isActive)
Response: { success, data: employee }

// Update employee
PUT /api/employees/:id
Headers: Authorization: Bearer <token>, Content-Type: multipart/form-data
Body: FormData (same as create)
Response: { success, data: employee }

// Delete employee
DELETE /api/employees/:id
Headers: Authorization: Bearer <token>
Response: { success, message }
```

---

## 🎨 **Styling Guide**

### Tailwind CSS v4 Usage

**Custom Classes** (defined in `index.css`):
```tsx
<button className="btn-primary">Primary Button</button>
<button className="btn-secondary">Secondary Button</button>
<input className="input-field" />
<div className="card">Card content</div>
<div className="stat-card">Stat card content</div>
```

**Utility Classes** (Tailwind):
```tsx
<div className="flex items-center justify-between">
  <h1 className="text-3xl font-bold text-gray-800">Title</h1>
  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg">
    Button
  </button>
</div>
```

**Responsive Design**:
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {/* Responsive grid */}
</div>
```

**Custom Colors**:
```tsx
<div className="bg-primary-500 text-white">
  Using custom primary color
</div>
```

### Ant Design Components

Used selectively for specific components:
- **Modal** - Confirmation dialogs
- **message** - Toast notifications

```tsx
import { message } from 'antd';

// Success message
message.success('Operation successful!');

// Error message
message.error('Something went wrong');
```

---

## 🐛 **Troubleshooting**

### Common Issues

**1. Cannot connect to backend**
```
Error: Network Error
```
**Solution:**
- Check if backend is running on http://localhost:5000
- Verify `VITE_API_URL` in `.env` file
- Check CORS settings in backend

**2. Login not working**
```
Error: Invalid credentials
```
**Solution:**
- Ensure user is registered in database
- Use correct credentials: `admin@test.com` / `admin123`
- Check backend logs for errors

**3. Images not loading**
```
Error: 404 on image URL
```
**Solution:**
- Check backend is serving `/uploads` folder
- Verify `IMAGE_BASE_URL` in `constants.ts`
- Ensure images are uploaded to backend

**4. Tailwind styles not applying**
```
Styles not visible
```
**Solution:**
- Restart dev server (`npm run dev`)
- Clear browser cache
- Check `@import "tailwindcss";` in `index.css`
- Verify `@tailwindcss/vite` plugin in `vite.config.ts`


```
Type errors in console
```
**Solution:**
- Run `npm install` to ensure all types are installed
- Check `tsconfig.json` configuration
- Restart VS Code/IDE

### Browser Compatibility

**Supported Browsers:**
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**Known Issues:**
- IE11 not supported (React 18 requirement)
- Safari < 14 may have issues with CSS Grid

---

## 📝 **Scripts Reference**

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run type-check   # Run TypeScript type checking
npm run lint         # Run ESLint (if configured)
```

---

## 🚀 **Deployment**

### Build for Production

```bash
npm run build
```

Output will be in `dist/` folder.

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
# Upload dist/ folder to Netlify
```

### Environment Variables for Production

Update `.env` for production:
```env
VITE_API_URL=https://your-backend-api.com/api
```

---

## 📚 **Additional Resources**

- [React Documentation](https://react.dev)
- [Tailwind CSS v4 Docs](https://tailwindcss.com)
- [Vite Documentation](https://vitejs.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Formik Documentation](https://formik.org)
- [Ant Design Components](https://ant.design)

---

## 👨‍💻 **Development Notes**

### Code Organization
- Components are organized by feature
- Reusable components in `common/`
- Type definitions separate from components
- Services handle all API calls
- Utils for helper functions

### Best Practices
- TypeScript for type safety
- Functional components with hooks
- Custom hooks for reusable logic
- Context API for global state
- Proper error handling
- Loading states for async operations
- Validation on both client and server

### Performance Optimizations
- Debounced search (500ms delay)
- Lazy loading (React.lazy if needed)
- Optimized images
- Code splitting with Vite
- Memoization where appropriate

---

## 🤝 **Contributing**

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

---

## 📄 **License**

This project is licensed under the MIT License.

---
