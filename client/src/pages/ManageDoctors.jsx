import { useState, useEffect } from "react";
import axios from "axios";

function ManageDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [name, setName] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [experience, setExperience] = useState("");
  const [fees, setFees] = useState("");
  const [availableDays, setAvailableDays] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fetchDoctors = async () => {
    try {
      const res = await axios.get("/api/doctors");
      setDoctors(res.data);
    } catch (err) {
      setError("Failed to load doctors");
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const resetForm = () => {
    setName("");
    setSpecialization("");
    setExperience("");
    setFees("");
    setAvailableDays("");
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!name.trim() || !specialization.trim() || !experience || !fees || !availableDays.trim()) {
      setError("All doctor fields are required");
      return;
    }

    // Convert comma-separated days string into an array
    const daysArray = availableDays
      .split(",")
      .map((day) => day.trim())
      .filter((day) => day !== "");

    const payload = {
      name,
      specialization,
      experience: Number(experience),
      fees: Number(fees),
      availableDays: daysArray,
    };

    try {
      const token = localStorage.getItem("token");
      const headers = { Authorization: `Bearer ${token}` };

      if (editingId) {
        await axios.put(`/api/doctors/${editingId}`, payload, { headers });
        setMessage("Doctor updated successfully");
      } else {
        await axios.post("/api/doctors", payload, { headers });
        setMessage("Doctor added successfully");
      }

      resetForm();
      fetchDoctors();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save doctor");
    }
  };

  const handleEdit = (doc) => {
    setEditingId(doc._id);
    setName(doc.name);
    setSpecialization(doc.specialization);
    setExperience(doc.experience);
    setFees(doc.fees);
    setAvailableDays(doc.availableDays.join(", "));
    setError("");
    setMessage("");
  };

  const handleDelete = async (id) => {
    setError("");
    setMessage("");
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`/api/doctors/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage("Doctor deleted successfully");
      fetchDoctors();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete doctor");
    }
  };

  return (
    <div>
      <h2>Manage Doctors</h2>
      {error && <div className="error-msg">{error}</div>}
      {message && <div className="success-msg">{message}</div>}

      <div className="card">
        <h3 style={{ marginBottom: "14px" }}>
          {editingId ? "Edit Doctor" : "Add New Doctor"}
        </h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Doctor Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Dr. Ananya Sharma"
            />
          </div>

          <div className="form-group">
            <label>Specialization</label>
            <input
              type="text"
              value={specialization}
              onChange={(e) => setSpecialization(e.target.value)}
              placeholder="e.g. Cardiologist"
            />
          </div>

          <div className="form-group">
            <label>Experience (Years)</label>
            <input
              type="number"
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              placeholder="e.g. 5"
              min="0"
            />
          </div>

          <div className="form-group">
            <label>Consultation Fees (Rs.)</label>
            <input
              type="number"
              value={fees}
              onChange={(e) => setFees(e.target.value)}
              placeholder="e.g. 500"
              min="0"
            />
          </div>

          <div className="form-group">
            <label>Available Days (comma separated)</label>
            <input
              type="text"
              value={availableDays}
              onChange={(e) => setAvailableDays(e.target.value)}
              placeholder="e.g. Monday, Wednesday, Friday"
            />
          </div>

          <div className="btn-group">
            <button type="submit" className="btn">
              {editingId ? "Update Doctor" : "Add Doctor"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="btn btn-secondary"
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="card table-wrapper">
        <h3 style={{ marginBottom: "14px" }}>Doctors List</h3>
        {doctors.length === 0 ? (
          <p>No doctors added yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Specialization</th>
                <th>Experience</th>
                <th>Fees</th>
                <th>Available Days</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {doctors.map((doc) => (
                <tr key={doc._id}>
                  <td>{doc.name}</td>
                  <td>{doc.specialization}</td>
                  <td>{doc.experience} yrs</td>
                  <td>Rs. {doc.fees}</td>
                  <td>{doc.availableDays.join(", ")}</td>
                  <td>
                    <div className="btn-group">
                      <button
                        onClick={() => handleEdit(doc)}
                        className="btn btn-secondary btn-sm"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(doc._id)}
                        className="btn btn-danger btn-sm"
                      >
                        Delete
                      </button>
                    </div>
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

export default ManageDoctors;
