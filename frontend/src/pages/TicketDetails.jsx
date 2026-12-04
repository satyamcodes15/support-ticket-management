
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";

function TicketDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [ticket, setTicket] = useState(null);
  const [status, setStatus] = useState("Open");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTicket = async () => {
      try {
        const response = await API.get(`/tickets/${id}`);
        setTicket(response.data.ticket);
        setStatus(response.data.ticket.status);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load ticket");
      } finally {
        setLoading(false);
      }
    };

    fetchTicket();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      const response = await API.put(`/tickets/${id}`, { status });
      setTicket(response.data.ticket);
      alert("Ticket status updated successfully!");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update ticket");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="page-message">Loading ticket...</p>;

  if (error && !ticket) {
    return (
      <div className="page-message">
        <p className="error-message">{error}</p>
        <button onClick={() => navigate("/")}>Back to Dashboard</button>
      </div>
    );
  }

  if (!ticket) return null;

  return (
    <div className="form-page">
      <div className="form-card details-card">
        <button
          className="back-btn"
          onClick={() => navigate("/")}
        >
          ← Back to Dashboard
        </button>

        <h1>Ticket Details</h1>

        <div className="ticket-info">
          <p><strong>Customer:</strong> {ticket.customerName}</p>
          <p><strong>Email:</strong> {ticket.customerEmail}</p>
          <p><strong>Subject:</strong> {ticket.subject}</p>
          <p><strong>Description:</strong> {ticket.description}</p>
          <p><strong>Priority:</strong> {ticket.priority}</p>
          <p><strong>Created:</strong> {new Date(ticket.createdAt).toLocaleString()}</p>
        </div>

        <form onSubmit={handleUpdate}>
          <label>Update Ticket Status</label>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>

          {error && <p className="error-message">{error}</p>}

          <button type="submit" disabled={saving}>
            {saving ? "Updating..." : "Update Status"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default TicketDetails;
