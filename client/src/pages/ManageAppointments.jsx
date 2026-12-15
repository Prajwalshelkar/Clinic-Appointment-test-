import { useState, useEffect } from "react";
import axios from "axios";

function ManageAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fetchAppointments = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("/api/admin/appointments", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAppointments(res.data);
    } catch (err) {
      setError("Failed to load appointments");
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleStatusChange = async (id, status) => {
    setError("");
    setMessage("");
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `/api/admin/appointments/${id}/status`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage(`Appointment ${status}`);
      fetchAppointments();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update status");
    }
  };

  return (
    <div>
      <h2>Manage Appointments</h2>
      {error && <div className="error-msg">{error}</div>}
      {message && <div className="success-msg">{message}</div>}

      <div className="card table-wrapper">
        {appointments.length === 0 ? (
          <p>No appointments found.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Patient</th>
                <th>Phone</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Time Slot</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((appt) => (
                <tr key={appt._id}>
                  <td>{appt.patient ? appt.patient.name : "Unknown"}</td>
                  <td>{appt.patient ? appt.patient.phone : "-"}</td>
                  <td>{appt.doctor ? appt.doctor.name : "Removed Doctor"}</td>
                  <td>{appt.date}</td>
                  <td>{appt.timeSlot}</td>
                  <td>
                    <span className={`badge badge-${appt.status}`}>
                      {appt.status}
                    </span>
                  </td>
                  <td>
                    {appt.status === "pending" ? (
                      <div className="btn-group">
                        <button
                          onClick={() => handleStatusChange(appt._id, "approved")}
                          className="btn btn-success btn-sm"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleStatusChange(appt._id, "rejected")}
                          className="btn btn-danger btn-sm"
                        >
                          Reject
                        </button>
                      </div>
                    ) : (
                      "-"
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default ManageAppointments;
