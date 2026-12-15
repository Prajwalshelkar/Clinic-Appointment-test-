import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  const fetchDoctors = async (specialization = "") => {
    try {
      const res = await axios.get("/api/doctors", {
        params: { specialization },
      });
      setDoctors(res.data);
    } catch (err) {
      setError("Failed to load doctors");
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchDoctors(search);
  };

  const handleReset = () => {
    setSearch("");
    fetchDoctors("");
  };

  return (
    <div>
      <h2>Our Doctors</h2>
      <p className="page-subtitle">Search by specialization and book a slot.</p>
      {error && <div className="error-msg">{error}</div>}

      <form onSubmit={handleSearch} className="search-bar">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by specialization (e.g. Cardiologist)"
        />
        <button type="submit" className="btn">
          Search
        </button>
        <button type="button" onClick={handleReset} className="btn btn-secondary">
          Reset
        </button>
      </form>

      {doctors.length === 0 ? (
        <div className="card">No doctors found.</div>
      ) : (
        <div className="grid">
          {doctors.map((doc) => (
            <div key={doc._id} className="card doctor-card">
              <div className="doctor-top">
                <div className="avatar">{doc.name.replace("Dr. ", "").charAt(0)}</div>
                <div>
                  <h3>{doc.name}</h3>
                  <span className="tag">{doc.specialization}</span>
                </div>
              </div>

              <div className="doctor-info">
                <p><span>Experience</span> {doc.experience} years</p>
                <p><span>Fee</span> Rs. {doc.fees}</p>
              </div>

              <div className="day-list">
                {doc.availableDays.map((day) => (
                  <span key={day} className="day-chip">{day.slice(0, 3)}</span>
                ))}
              </div>

              <Link to={`/book?doctorId=${doc._id}`} className="btn btn-full">
                Book Appointment
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Doctors;