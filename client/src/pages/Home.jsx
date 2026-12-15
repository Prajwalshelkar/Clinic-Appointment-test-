import { Link } from "react-router-dom";

function Home() {
  const token = localStorage.getItem("token");
  const userData = localStorage.getItem("user");
  const user = userData ? JSON.parse(userData) : null;

  return (
    <div>
      <section className="hero">
        <h1>Book your doctor appointment online</h1>
        <p>
          Find experienced doctors by specialization and book a time slot in a few clicks.
          No phone calls, no waiting in line.
        </p>

        <div className="btn-group">
          <Link to="/doctors" className="btn btn-light">
            View Doctors
          </Link>

          {!token && (
            <Link to="/register" className="btn btn-outline">
              Patient Register
            </Link>
          )}

          {token && user && user.role === "patient" && (
            <Link to="/book" className="btn btn-outline">
              Book Appointment
            </Link>
          )}

          {token && user && user.role === "admin" && (
            <Link to="/admin" className="btn btn-outline">
              Go to Admin Dashboard
            </Link>
          )}
        </div>
      </section>

      <h2 className="section-title">How it works</h2>
      <div className="grid">
        <div className="card step-card">
          <div className="step-number">1</div>
          <h3>Create an account</h3>
          <p>Register with your name, email and phone number.</p>
        </div>
        <div className="card step-card">
          <div className="step-number">2</div>
          <h3>Choose a doctor</h3>
          <p>Search by specialization and check the days each doctor is available.</p>
        </div>
        <div className="card step-card">
          <div className="step-number">3</div>
          <h3>Book and track</h3>
          <p>Pick a date and slot, then follow the status in My Appointments.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;