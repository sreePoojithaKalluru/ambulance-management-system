# 📂 Folder Structure Reference Guide

## Complete Directory Tree

```
ambulance/
│
├── public/                      # Public static assets
│   ├── index.html
│   ├── favicon.ico
│   └── ... (other static files)
│
├── src/
│   │
│   ├── components/              # Reusable UI Components
│   │   ├── Navbar.js           # ✅ Navigation bar (links, auth buttons)
│   │   └── Footer.js           # ✅ Footer component
│   │
│   ├── context/                # React Context Providers
│   │   └── AuthContext.js      # ✅ Authentication state management
│   │
│   ├── pages/                  # Page Components
│   │   │
│   │   ├── Home.js             # ✅ Landing page
│   │   ├── About.js            # ✅ About Us page
│   │   ├── Contact.js           # ✅ Contact page
│   │   │
│   │   ├── Login.js            # ✅ Login page
│   │   ├── Signup.js           # ✅ Registration page
│   │   │
│   │   ├── AdminDashboard.js   # ✅ Admin management page
│   │   ├── DoctorDashboard.js  # ✅ Hospital/Doctor management
│   │   └── DriverDashboard.js  # ✅ Ambulance driver page
│   │
│   ├── assets/                  # Images and other assets
│   │   └── assets/
│   │       ├── assets_admin/
│   │       └── assets_frontend/
│   │
│   ├── App.js                   # ✅ Main app with routing
│   ├── index.js                 # ✅ Entry point
│   ├── index.css                # ✅ Global styles (Tailwind)
│   ├── reportWebVitals.js
│   └── setupTests.js
│
├── node_modules/               # Dependencies (auto-generated)
│
├── package.json                 # ✅ Project dependencies
├── tailwind.config.js           # ✅ Tailwind CSS config
├── README.md                    # ✅ Project documentation
└── FOLDER_STRUCTURE.md          # This file

```

## 📋 File Purpose Reference

### Core Application Files

| File Path | Purpose | Key Exports/Features |
|-----------|---------|---------------------|
| `src/index.js` | Entry point for React app | Renders App component, loads CSS |
| `src/index.css` | Global styles | Tailwind CSS directives |
| `src/App.js` | Main app component | React Router setup, route configuration |

### Components (src/components/)

| File | Purpose | Imports From |
|------|---------|--------------|
| `Navbar.js` | Top navigation bar | `react-router-dom` (Link), `./context/AuthContext` |
| `Footer.js` | Bottom footer | None (standalone) |

### Context (src/context/)

| File | Purpose | Key Functions |
|------|---------|---------------|
| `AuthContext.js` | User authentication state | `useAuth()` hook, login/logout functions |

### Pages (src/pages/)

| File | Purpose | Route | Key Features |
|------|---------|-------|--------------|
| `Home.js` | Landing page | `/` | Hero, features, CTA |
| `About.js` | About information | `/about` | Mission, features, how it works |
| `Contact.js` | Contact form | `/contact` | Contact info, form |
| `Login.js` | User login | `/login` | Username, password, user type |
| `Signup.js` | User registration | `/signup` | Full registration form |
| `AdminDashboard.js` | Admin panel | `/dashboard/admin` | Manage drivers/doctors |
| `DoctorDashboard.js` | Hospital panel | `/dashboard/doctor` | Bed & equipment management |
| `DriverDashboard.js` | Driver panel | `/dashboard/driver` | Hospital search & booking |

## 🔄 Import/Export Flow

### AuthContext Flow
```
AuthContext.js → useAuth() hook
    ↓
Used in: App.js, Navbar.js, Login.js, Signup.js
```

### Component Imports
```
Navbar.js:
  - From './context/AuthContext' → useAuth
  - From 'react-router-dom' → Link, useNavigate

Footer.js:
  - Standalone, no imports needed
```

### Page Imports
```
All pages import:
  - From '../context/AuthContext' (Login, Signup, Admin, Doctor, Driver)
  - From 'react-router-dom' (Login, Signup)
  - From '../components/Navbar' (None - handled by App.js)
```

### Routing Flow
```
App.js (AuthProvider)
  └── Router
      └── Navbar (always visible)
      └── Routes
          ├── Home (/)
          ├── About (/about)
          ├── Contact (/contact)
          ├── Login (/login)
          ├── Signup (/signup)
          ├── Admin Dashboard (/dashboard/admin)
          ├── Doctor Dashboard (/dashboard/doctor)
          └── Driver Dashboard (/dashboard/driver)
      └── Footer (always visible)
```

## 🎯 Where to Add New Features

### Adding a New Page
1. Create file in `src/pages/YourPage.js`
2. Add route in `src/App.js`:
   ```javascript
   <Route path="/your-path" element={<YourPage />} />
   ```
3. Add link in `src/components/Navbar.js` (if needed)

### Adding a New Component
1. Create file in `src/components/YourComponent.js`
2. Import in the page where needed:
   ```javascript
   import YourComponent from '../components/YourComponent';
   ```

### Adding a New Context
1. Create file in `src/context/YourContext.js`
2. Wrap with provider in `src/App.js`
3. Use hook in components: `useYourContext()`

## 📍 Key Routing Paths

| Path | Component | Access | Purpose |
|------|-----------|--------|---------|
| `/` | Home | Public | Landing page |
| `/about` | About | Public | Information |
| `/contact` | Contact | Public | Contact form |
| `/login` | Login | Public | Sign in |
| `/signup` | Signup | Public | Register |
| `/dashboard/admin` | AdminDashboard | Protected | Admin panel |
| `/dashboard/doctor` | DoctorDashboard | Protected | Hospital panel |
| `/dashboard/driver` | DriverDashboard | Protected | Driver panel |

## ✅ Checklist for New Developers

- [ ] Read README.md
- [ ] Install dependencies: `npm install`
- [ ] Start dev server: `npm start`
- [ ] Understand AuthContext in `src/context/`
- [ ] Review routing in `src/App.js`
- [ ] Explore each dashboard functionality
- [ ] Check Tailwind CSS config in `tailwind.config.js`

## 🔧 Configuration Files

| File | Purpose |
|------|---------|
| `package.json` | Dependencies, scripts |
| `tailwind.config.js` | Tailwind CSS configuration |
| `public/index.html` | HTML template |

## 📦 Dependencies Reference

### Installed via npm
- `react` - Core framework
- `react-dom` - DOM rendering
- `react-router-dom` - Routing
- `axios` - HTTP requests
- `react-toastify` - Notifications
- `tailwindcss` - Styling

### Scripts Reference
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests

---

This document helps navigate the codebase and understand the project structure.

