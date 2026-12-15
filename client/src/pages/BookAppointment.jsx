import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";

const TIME_SLOTS = [
  "09:00 AM - 09:30 AM",
  "10:00 AM - 10:30 AM",
  "11:00 AM - 11:30 AM",
  "02:00 PM - 02:30 PM",
  "03:00 PM - 03:30 PM",
  "04:00 PM - 04:30 PM",
];

function BookAppointment() {
  const [searchParams] = useSearchParams();
  const [doctors, setDoctors] = useState([]);
  const [doctorId, setDoctorId] = useState(searchParams.get("doctorId") || "");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const loadDoctors = async () => {
      try {
        const res = await axios.get("/api/doctors");
        setDoctors(res.data);
      } catch (err) {
        setError("Failed to load doctors list");
      }
    };
    loadDoctors();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!doctorId || !date || !timeSlot) {
      setError("Please select a doctor, date, and time slot");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "/api/appointments",
        { doctor: doctorId, date, timeSlot },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setSuccess("Appointment booked successfully! Redirecting...");
      setTimeout(() => {
        navigate("/my-appointments");
      }, 1000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to book appointment");
    }
  };

  return (
    <div className="card form-card">
      <h2>Book an Appointment</h2>
      {error && <div className="error-msg">{error}</div>}
      {success && <div className="success-msg">{success}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Select Doctor</label>
          <select value={doctorId} onChange={(e) => setDoctorId(e.target.value)}>
            <option value="">-- Choose a Doctor --</option>
            {doctors.map((doc) => (
              <option key={doc._id} value={doc._id}>
                {doc.name} ({doc.specialization}) - Rs. {doc.fees}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Appointment Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            min={new Date().toISOString().split("T")[0]}
          />
        </div>

        <div className="form-group">
          <label>Time Slot</label>
          <select value={timeSlot} onChange={(e) => setTimeSlot(e.target.value)}>
            <option value="">-- Choose a Time Slot --</option>
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>

        <button type="submit" className="btn">
          Confirm Booking
        </button>
      </form>
    </div>
  );
}

export default BookAppointment;
