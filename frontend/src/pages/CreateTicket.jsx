
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function CreateTicket() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    customerName: "",
    customerEmail: "",
    subject: "",
    description: "",
    priority: "Medium"
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await API.post("/tickets", formData);
      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to create ticket"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page">
      <div className="form-card">
        <button
          type="button"
          className="back-btn"
          onClick={() => navigate("/")}
        >
          ← Back to Dashboard
        </button>

        <h1>Create Support Ticket</h1>
        <p>Enter the customer issue details below.</p>

        <form onSubmit={handleSubmit}>
          <label>Customer Name</label>
          <input
            type="text"
            name="customerName"
            placeholder="Enter customer name"
            value={formData.customerName}
            onChange={handleChange}
            required
          />

          <label>Customer Email</label>
          <input
            type="email"
            name="customerEmail"
            placeholder="Enter customer email"
            value={formData.customerEmail}
            onChange={handleChange}
            required
          />

          <label>Subject</label>
          <input
            type="text"
            name="subject"
            placeholder="Enter ticket subject"
            value={formData.subject}
            onChange={handleChange}
            required
          />

          <label>Description</label>
          <textarea
            name="description"
            placeholder="Describe the customer's issue"
            value={formData.description}
            onChange={handleChange}
            rows="5"
            required
          />

          <label>Priority</label>
          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>

          {error && <p className="error-message">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "Creating..." : "Create Ticket"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateTicket;
