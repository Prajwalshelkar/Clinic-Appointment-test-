import { Link } from "react-router-dom";

function Home() {
  const token = localStorage.getItem("token");
  const userData = localStorage.getItem("user");
  const user = userData ? JSON.parse(userData) : null;

  return (
    <div className="card">
      <h1>Welcome to the Clinic Appointment Booking System</h1>
      <p style={{ marginBottom: "16px", color: "#555555" }}>
        Find experienced doctors by specialization and book your clinic appointment online.
      </p>

      <div className="btn-group">
        <Link to="/doctors" className="btn">
          View Doctors
        </Link>

        {!token && (
          <Link to="/register" className="btn btn-secondary">
            Patient Register
          </Link>
        )}

        {token && user && user.role === "patient" && (
          <Link to="/book" className="btn btn-secondary">
            Book Appointment
          </Link>
        )}

        {token && user && user.role === "admin" && (
          <Link to="/admin" className="btn btn-secondary">
            Go to Admin Dashboard
          </Link>
        )}
      </div>
    </div>
  );
}

export default Home;
