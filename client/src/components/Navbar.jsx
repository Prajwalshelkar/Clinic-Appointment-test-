import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const userData = localStorage.getItem("user");
  const user = userData ? JSON.parse(userData) : null;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <span className="brand-mark">+</span>
        Clinic Appointment System
      </Link>

      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/doctors">Doctors</Link>

        {!token && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}

        {token && user && user.role === "patient" && (
          <>
            <Link to="/book">Book Appointment</Link>
            <Link to="/my-appointments">My Appointments</Link>
          </>
        )}

        {token && user && user.role === "admin" && (
          <>
            <Link to="/admin">Dashboard</Link>
            <Link to="/admin/doctors">Manage Doctors</Link>
            <Link to="/admin/appointments">Manage Appointments</Link>
          </>
        )}

        {token && user && (
          <>
            <span className="navbar-user">Hello, {user.name}</span>
            <button onClick={handleLogout} className="btn btn-secondary btn-sm">
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;