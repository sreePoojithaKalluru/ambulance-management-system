# 🚑 Ambulance Management System

A comprehensive frontend React.js application for managing emergency ambulance services, connecting ambulances with hospitals for efficient patient care.

## 📋 Overview

This platform solves the critical problem of coordinating emergency medical services by providing real-time communication between:
- **Ambulance Drivers** - Find appropriate hospitals and book beds
- **Hospital Doctors** - Manage bed and equipment availability
- **Administrators** - Manage drivers and doctors

## 🎯 Problem Statement

In crowded situations where people get injured, traditional ambulance services face challenges:
- Ambulances may be busy
- Hospitals may be full
- Specific treatments may not be available at the nearest hospital
- Lack of real-time bed availability information

## ✨ Key Features

### For Ambulance Drivers
- Search hospitals based on patient condition
- View real-time bed availability (General, ICU, Emergency)
- Book hospital slots instantly
- Track booking history
- Simple, user-friendly interface

### For Hospital Doctors
- Manage bed availability in real-time
- Update bed occupancy by type (General, ICU, Emergency, Pediatric)
- Manage medical equipment availability
- View hospital statistics and occupancy rates

### For Administrators
- Manage ambulance drivers (Add/Remove)
- Manage hospital doctors (Add/Remove)
- View all drivers and doctors
- Control system access

## 📁 Project Structure

```
ambulance/
├── public/               # Static files
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── Navbar.js     # Navigation bar
│   │   └── Footer.js     # Footer component
│   ├── context/          # React Context for state management
│   │   └── AuthContext.js # Authentication context
│   ├── pages/            # Page components
│   │   ├── Home.js       # Homepage
│   │   ├── About.js      # About Us page
│   │   ├── Contact.js    # Contact page
│   │   ├── Login.js      # Login page
│   │   ├── Signup.js     # Signup page
│   │   ├── AdminDashboard.js    # Admin dashboard
│   │   ├── DoctorDashboard.js   # Doctor/Hospital dashboard
│   │   └── DriverDashboard.js   # Driver dashboard
│   ├── App.js            # Main App component with routing
│   ├── index.js          # Entry point
│   └── index.css         # Global styles (Tailwind CSS)
├── tailwind.config.js    # Tailwind CSS configuration
└── package.json          # Dependencies

```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ambulance
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will open at [http://localhost:3000](http://localhost:3000)

## 🎨 Technologies Used

- **React.js** - Frontend framework
- **React Router DOM** - Routing
- **Tailwind CSS** - Styling
- **React Context API** - State management

## 📱 Pages Overview

### Public Pages
- **Home** (`/`) - Landing page with feature overview
- **About Us** (`/about`) - Information about the platform
- **Contact** (`/contact`) - Contact information and form
- **Login** (`/login`) - User authentication
- **Signup** (`/signup`) - User registration

### Dashboard Pages (Protected)
- **Admin Dashboard** (`/dashboard/admin`) - Driver and doctor management
- **Doctor Dashboard** (`/dashboard/doctor`) - Bed and equipment management
- **Driver Dashboard** (`/dashboard/driver`) - Hospital search and booking

## 👥 User Types

### 1. Admin
- Create and manage driver accounts
- Create and manage doctor accounts
- View system statistics
- Remove users

### 2. Doctor/Hospital
- Update bed availability by type
- Manage medical equipment availability
- View hospital statistics
- Real-time updates for ambulance drivers

### 3. Ambulance Driver
- Enter patient condition
- View recommended hospitals
- Check bed availability
- Book hospital slots
- View booking history

## 💡 How It Works

1. **User Registration**: Users sign up as Admin, Doctor, or Driver
2. **Hospital Management**: Doctors update bed and equipment availability
3. **Emergency Response**: Drivers search for hospitals based on patient condition
4. **Booking**: Drivers book available hospital slots
5. **Transport**: Ambulance transports patient to the booked hospital

## 🎯 Workflow Example

1. Emergency occurs → Ambulance driver receives call
2. Driver logs into dashboard
3. Enters patient condition (e.g., "Leg fracture")
4. System shows hospitals with orthopedic specialty
5. Driver views bed availability for each hospital
6. Driver books slot at available hospital
7. Ambulance proceeds to booked hospital
8. Patient receives appropriate care

## 📝 Usage Instructions

### For Drivers
1. Login with driver credentials
2. Enter patient condition in the search box
3. Browse available hospitals
4. Check bed availability
5. Click "Book Slot" on chosen hospital
6. Proceed to hospital with patient

### For Doctors
1. Login with doctor credentials
2. View current bed and equipment status
3. Click "Update" on any row to modify availability
4. Enter new availability numbers
5. Updates reflect immediately for drivers

### For Admins
1. Login with admin credentials
2. Switch between "Drivers" and "Doctors" tabs
3. Click "+ Add Driver/Doctor" to add new users
4. Fill in user information
5. Click "Remove" to remove users (with confirmation)

## 🔐 Authentication

- Login state managed via React Context API
- User sessions stored in localStorage
- Protected routes require authentication
- Role-based dashboard access

## 🎨 Styling

The application uses **Tailwind CSS** for modern, responsive design:
- Responsive layouts for mobile and desktop
- Clean, professional UI
- Smooth transitions and hover effects
- Color-coded status indicators

## 📦 Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## 🐛 Troubleshooting

If you encounter issues:

1. Clear node_modules and reinstall:
```bash
rm -rf node_modules
npm install
```

2. Clear browser cache
3. Check console for error messages

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Development

Built with ❤️ for better emergency medical services coordination.

---

**Note**: This is a frontend-only implementation. For production use, integrate with a backend API for persistent data storage and real-time updates.
