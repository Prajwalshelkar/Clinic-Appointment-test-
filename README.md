# Clinic Appointment Booking System

A simple full-stack web application built with React (Vite), Node.js, Express.js, and MongoDB. Patients can register, browse doctors by specialization, book appointments without double-booking, and cancel pending appointments. Admins can log in to view clinic stats, manage doctors, approve or reject appointments, and view registered users.

## Tech Stack

- **Frontend:** React (Vite), React Router, Axios, Plain CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT (`jsonwebtoken`) and `bcryptjs`

## Folder Structure

```text
/server
  /models         -> User.js, Doctor.js, Appointment.js
  /routes         -> authRoutes.js, doctorRoutes.js, appointmentRoutes.js, adminRoutes.js
  /controllers    -> authController.js, doctorController.js, appointmentController.js, adminController.js
  /middleware     -> authMiddleware.js, adminMiddleware.js
  server.js
  seedAdmin.js
  seedDoctors.js
  .env
  .env.example

/client
  /src/pages      -> Home.jsx, Register.jsx, Login.jsx, Doctors.jsx, BookAppointment.jsx, MyAppointments.jsx, AdminDashboard.jsx, ManageDoctors.jsx, ManageAppointments.jsx
  /src/components -> Navbar.jsx, ProtectedRoute.jsx
  App.jsx
  main.jsx
  App.css
```

## Environment Variables

Inside `/server/.env` (a copy is also provided in `/server/.env.example`):

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/clinicdb
JWT_SECRET=my_super_secret_jwt_key_123
```

Make sure MongoDB is running locally at `mongodb://127.0.0.1:27017/clinicdb` before starting the backend.

## Setup and Run Steps (VS Code Terminal)

### 1. Backend Setup

Open a terminal in VS Code and run:

```bash
cd server
npm install
node seedAdmin.js
node seedDoctors.js
npm run dev
```

- `node seedAdmin.js` creates the default admin account:
  - **Email:** `admin@clinic.com`
  - **Password:** `admin123`
- `node seedDoctors.js` adds 4 sample doctors to the database.
- The backend server will start on `http://localhost:5000`.

### 2. Frontend Setup

Open a second terminal in VS Code and run:

```bash
cd client
npm install
npm run dev
```

- The frontend app will start on `http://localhost:5173`.

## API Endpoints

### Auth
- `POST /api/auth/register` - Register a new patient
- `POST /api/auth/login` - Login as patient or admin

### Doctors
- `GET /api/doctors` - Get all doctors (supports `?specialization=...` query)
- `POST /api/doctors` - Add a new doctor (Admin only)
- `PUT /api/doctors/:id` - Update a doctor (Admin only)
- `DELETE /api/doctors/:id` - Delete a doctor (Admin only)

### Appointments (Patient)
- `POST /api/appointments` - Book an appointment (prevents double booking for same doctor, date, and slot)
- `GET /api/appointments/my` - Get logged-in patient's appointments
- `PUT /api/appointments/:id/cancel` - Cancel a pending appointment

### Admin
- `GET /api/admin/appointments` - Get all appointments (Admin only)
- `PUT /api/admin/appointments/:id/status` - Approve or reject an appointment (Admin only)
- `GET /api/admin/users` - Get all registered users (Admin only)
- `GET /api/admin/stats` - Get total patients, total doctors, and total appointments (Admin only)
