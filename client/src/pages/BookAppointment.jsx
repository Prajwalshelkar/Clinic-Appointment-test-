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

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// Today's date as YYYY-MM-DD in local time (used as the minimum date)
const getToday = () => {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
};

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

  const selectedDoctor = doctors.find((doc) => doc._id === doctorId);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!doctorId || !date || !timeSlot) {
      setError("Please select a doctor, date, and time slot");
      return;
    }

    // Check that the doctor works on the weekday of the chosen date
    const dayName = DAY_NAMES[new Date(date + "T00:00:00").getDay()];
    const worksOnThatDay = selectedDoctor.availableDays.some(
      (d) => d.toLowerCase() === dayName.toLowerCase()
    );

    if (!worksOnThatDay) {
      setError(`${selectedDoctor.name} is not available on ${dayName}`);
      return;
    }

    try {
      await axios.post("/api/appointments", { doctor: doctorId, date, timeSlot });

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
      <p className="page-subtitle">Choose a doctor, a date and a time slot.</p>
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
          {selectedDoctor && (
            <p className="hint">
              Available on: {selectedDoctor.availableDays.join(", ")}
            </p>
          )}
        </div>

        <div className="form-group">
          <label>Appointment Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            min={getToday()}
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

        <button type="submit" className="btn btn-full">
          Confirm Booking
        </button>
      </form>
    </div>
  );
}

export default BookAppointment;