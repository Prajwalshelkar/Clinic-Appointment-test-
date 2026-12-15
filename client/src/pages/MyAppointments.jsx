import { useState, useEffect } from "react";
import axios from "axios";

function MyAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fetchMyAppointments = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("/api/appointments/my", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAppointments(res.data);
    } catch (err) {
      setError("Failed to load your appointments");
    }
  };

  useEffect(() => {
    fetchMyAppointments();
  }, []);

  const handleCancel = async (id) => {
    setError("");
    setMessage("");
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `/api/appointments/${id}/cancel`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage("Appointment cancelled");
      fetchMyAppointments();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to cancel appointment");
    }
  };

  return (
    <div>
      <h2>My Appointments</h2>
      {error && <div className="error-msg">{error}</div>}
      {message && <div className="success-msg">{message}</div>}

      {appointments.length === 0 ? (
        <div className="card">You have no appointments yet.</div>
      ) : (
        <div className="card table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Doctor</th>
                <th>Specialization</th>
                <th>Date</th>
                <th>Time Slot</th>
                <th>Fee</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((appt) => (
                <tr key={appt._id}>
                  <td>{appt.doctor ? appt.doctor.name : "Removed Doctor"}</td>
                  <td>{appt.doctor ? appt.doctor.specialization : "-"}</td>
                  <td>{appt.date}</td>
                  <td>{appt.timeSlot}</td>
                  <td>{appt.doctor ? `Rs. ${appt.doctor.fees}` : "-"}</td>
                  <td>
                    <span className={`badge badge-${appt.status}`}>
                      {appt.status}
                    </span>
                  </td>
                  <td>
                    {appt.status === "pending" ? (
                      <button
                        onClick={() => handleCancel(appt._id)}
                        className="btn btn-danger btn-sm"
                      >
                        Cancel
                      </button>
                    ) : (
                      "-"
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default MyAppointments;
