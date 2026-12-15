import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Doctors from "./pages/Doctors";
import BookAppointment from "./pages/BookAppointment";
import MyAppointments from "./pages/MyAppointments";
import AdminDashboard from "./pages/AdminDashboard";
import ManageDoctors from "./pages/ManageDoctors";
import ManageAppointments from "./pages/ManageAppointments";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/*"
          element={
            <div className="app-layout">
              <Navbar />
              <div className="main-area">
                <main className="container">
                  <Routes>
                    <Route
                      path="/"
                      element={
                        <ProtectedRoute>
                          <Home />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/doctors"
                      element={
                        <ProtectedRoute>
                          <Doctors />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/book"
                      element={
                        <ProtectedRoute>
                          <BookAppointment />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/my-appointments"
                      element={
                        <ProtectedRoute>
                          <MyAppointments />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/admin"
                      element={
                        <ProtectedRoute adminOnly={true}>
                          <AdminDashboard />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/admin/doctors"
                      element={
                        <ProtectedRoute adminOnly={true}>
                          <ManageDoctors />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/admin/appointments"
                      element={
                        <ProtectedRoute adminOnly={true}>
                          <ManageAppointments />
                        </ProtectedRoute>
                      }
                    />
                  </Routes>
                </main>
              </div>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
