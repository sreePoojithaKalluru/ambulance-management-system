# 🚀 Quick Start Guide

## ⚡ Getting Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Application
```bash
npm start
```

### 3. Open Your Browser
Go to: **http://localhost:3000**

---

## 🎯 How to Use Each Dashboard

### 👨‍💼 Admin Dashboard (`/dashboard/admin`)

**Purpose**: Manage drivers and doctors

**Features**:
- View all registered drivers
- View all registered doctors
- Add new drivers (click "+ Add Driver")
- Add new doctors (click "+ Add Doctor")
- Remove drivers/doctors (click "Remove")

**How to Add a User**:
1. Click "+ Add Driver" or "+ Add Doctor"
2. Enter name, phone, and other details
3. Click OK

**Tab Switching**:
- Click "Drivers" tab to see ambulance drivers
- Click "Doctors" tab to see hospital doctors

---

### 🏥 Doctor Dashboard (`/dashboard/doctor`)

**Purpose**: Manage hospital bed and equipment availability

**Features**:
- View bed availability by type (General, ICU, Emergency, Pediatric)
- Update bed counts
- Manage equipment availability
- View hospital statistics

**How to Update Bed Availability**:
1. Go to "Bed Availability" table
2. Click "Update" button on the row you want to change
3. Enter new "Available" count
4. Enter new "Occupied" count
5. Click OK

**Statistics**:
- Total available beds shown at top
- Bed occupancy percentage displayed

---

### 🚑 Driver Dashboard (`/dashboard/driver`)

**Purpose**: Find hospitals and book beds for patients

**Features**:
- Enter patient condition
- View hospitals based on condition
- See bed availability for each hospital
- Book hospital slots
- View booking history

**How to Book a Hospital Slot**:
1. Enter patient condition (e.g., "Leg fracture")
2. Browse available hospitals
3. Check bed availability for each hospital
4. Click "Book Slot" on your chosen hospital
5. Proceed to the hospital

**Hospital Information Shows**:
- Distance from current location
- Specialty (e.g., Orthopedic, Trauma)
- Bed availability (General, ICU, Emergency)
- Contact phone number

**Color Coding**:
- 🟢 Green: Good availability (>5 beds for general, >2 for ICU)
- 🟠 Orange: Limited availability

---

## 👤 User Roles

### Admin
**Login**: Select "Admin" in user type dropdown
**Can Do**: Manage all drivers and doctors

### Doctor/Hospital
**Login**: Select "Doctor/Hospital" in user type dropdown
**Can Do**: Update bed and equipment availability

### Driver
**Login**: Select "Ambulance Driver" in user type dropdown
**Can Do**: Search hospitals and book slots

---

## 🔐 Login & Signup

### Login Page (`/login`)
1. Select your user type (Driver/Doctor/Admin)
2. Enter username
3. Enter password
4. Click "Login"

### Signup Page (`/signup`)
1. Select your user type
2. Fill in all fields:
   - Full Name
   - Username
   - Email
   - Phone
   - Password
   - Confirm Password
3. Click "Create Account"

**Note**: For demo purposes, any credentials work!

---

## 🌐 Navigation

### Top Navigation Bar (Always Visible)
- **Home** - Go to landing page
- **About Us** - Learn about the platform
- **Contact** - Contact information
- **Dashboard** (when logged in) - Go to your dashboard
- **Logout** (when logged in) - Sign out
- **Login / Sign Up** (when not logged in) - Sign in or register

---

## 📱 Key Features by Role

### Problem We Solve

**Before this system:**
- ❌ Ambulance doesn't know which hospital has beds
- ❌ Driver takes patient to full hospital
- ❌ Delayed care due to misinformation
- ❌ Wasted time visiting multiple hospitals

**With this system:**
- ✅ Real-time bed availability
- ✅ Hospital selected based on patient condition
- ✅ Slot booked before arrival
- ✅ Faster patient care

---

## 💡 Example Workflows

### Example 1: Ambulance Driver Transport
```
1. Driver receives emergency call
2. Driver logs into dashboard
3. Enters patient condition: "Leg fracture"
4. System shows hospitals with orthopedic care
5. Driver sees "City Hospital" has 10 general beds available
6. Driver clicks "Book Slot"
7. Ambulance proceeds to City Hospital
8. Patient receives immediate care
```

### Example 2: Hospital Updates Status
```
1. Doctor logs into dashboard
2. Sees current bed status
3. 5 more patients arrived
4. Doctor clicks "Update" on ICU row
5. Changes available: 3 → 0
6. Changes occupied: 17 → 20
7. Save changes
8. Drivers now see updated availability
```

### Example 3: Admin Adds New Driver
```
1. Admin logs into dashboard
2. Clicks "Drivers" tab
3. Clicks "+ Add Driver"
4. Enters: Name, Phone, Ambulance Number
5. New driver appears in the list
6. Driver can now login
```

---

## 🎨 UI Features

### Color Coding
- 🟢 **Green**: Available, good status
- 🔴 **Red**: Occupied, remove actions
- 🔵 **Blue**: Buttons, links, primary actions
- 🟡 **Yellow**: Warnings, limited availability

### Responsive Design
- Desktop: Full feature layout
- Tablet: Adapted grid layout
- Mobile: Stacked cards

---

## 🚨 Important Notes

### Data Persistence
- This is a **frontend-only** demo
- Data is not saved to a database
- Refresh will reset data
- For production, add backend API

### Demo Credentials
- All login attempts succeed
- Any username/password works
- User role selected in dropdown

### Browser Compatibility
- Chrome (recommended)
- Firefox
- Edge
- Safari

---

## 🔧 Troubleshooting

### Problem: App won't start
**Solution**: 
```bash
rm -rf node_modules
npm install
npm start
```

### Problem: Styles not loading
**Solution**: Check `tailwind.config.js` exists and restart dev server

### Problem: Cannot login
**Solution**: Ensure you select correct user type in dropdown

### Problem: Dashboard not showing
**Solution**: You must be logged in to access dashboards

---

## 📞 Need Help?

- Check `README.md` for detailed documentation
- Check `FOLDER_STRUCTURE.md` for file organization
- Run `npm start` to see console errors

---

## 🎓 Learning Path

1. **Start Here**: Home page (`/`)
2. **Learn More**: About page (`/about`)
3. **Sign Up**: Create account (`/signup`)
4. **Login**: Access dashboard (`/login`)
5. **Explore**: Try each dashboard type
6. **Customize**: Modify components in `src/`

---

**Ready to start? Run `npm start` now!** 🚀

