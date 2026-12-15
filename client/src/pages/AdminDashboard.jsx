import { useState, useEffect } from "react";
import axios from "axios";

function AdminDashboard() {
  const [stats, setStats] = useState({
    totalPatients: 0,
    totalDoctors: 0,
    totalAppointments: 0,
  });
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem("token");
        const headers = { Authorization: `Bearer ${token}` };

        const [statsRes, usersRes] = await Promise.all([
          axios.get("/api/admin/stats", { headers }),
          axios.get("/api/admin/users", { headers }),
        ]);

        setStats(statsRes.data);
        setUsers(usersRes.data);
      } catch (err) {
        setError("Failed to load dashboard data");
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div>
      <h2>Admin Dashboard</h2>
      {error && <div className="error-msg">{error}</div>}

      <div className="stats-grid">
        <div className="card stat-card">
          <h3>Total Patients</h3>
          <div className="stat-number">{stats.totalPatients}</div>
        </div>
        <div className="card stat-card">
          <h3>Total Doctors</h3>
          <div className="stat-number">{stats.totalDoctors}</div>
        </div>
        <div className="card stat-card">
          <h3>Total Appointments</h3>
          <div className="stat-number">{stats.totalAppointments}</div>
        </div>
      </div>

      <div className="card table-wrapper">
        <h3 style={{ marginBottom: "14px" }}>Registered Users</h3>
        {users.length === 0 ? (
          <p>No users found.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td>{user.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
