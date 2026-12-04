
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Dashboard() {
  const navigate = useNavigate();

  const [tickets, setTickets] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const fetchTickets = async () => {
    try {
      setLoading(true);
      const response = await API.get("/tickets");
      setTickets(response.data.tickets);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load tickets");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this ticket?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/tickets/${id}`);
      setTickets((previous) =>
        previous.filter((ticket) => ticket._id !== id)
      );
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete ticket");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const filteredTickets =
    filter === "All"
      ? tickets
      : tickets.filter((ticket) => ticket.status === filter);

  const openCount = tickets.filter(
    (ticket) => ticket.status === "Open"
  ).length;

  const progressCount = tickets.filter(
    (ticket) => ticket.status === "In Progress"
  ).length;

  const resolvedCount = tickets.filter(
    (ticket) => ticket.status === "Resolved"
  ).length;

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div>
          <h1>SupportDesk</h1>
          <p>Welcome back, {user.name || "Admin"}</p>
        </div>

        <div className="header-actions">
          <button onClick={() => navigate("/create-ticket")}>
            + Create Ticket
          </button>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <main className="dashboard-main">
        <h2>Dashboard Overview</h2>
        <p>Monitor and manage your customer support tickets.</p>

        <section className="stats-grid">
          <div className="stat-card">
            <h3>Total Tickets</h3>
            <h2>{tickets.length}</h2>
          </div>

          <div className="stat-card">
            <h3>Open</h3>
            <h2>{openCount}</h2>
          </div>

          <div className="stat-card">
            <h3>In Progress</h3>
            <h2>{progressCount}</h2>
          </div>

          <div className="stat-card">
            <h3>Resolved</h3>
            <h2>{resolvedCount}</h2>
          </div>
        </section>

        <section className="tickets-section">
          <div className="tickets-heading">
            <h2>Support Tickets</h2>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All Tickets</option>
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>

          {loading ? (
            <p>Loading tickets...</p>
          ) : error ? (
            <p className="error-message">{error}</p>
          ) : filteredTickets.length === 0 ? (
            <p>No tickets found.</p>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Subject</th>
                    <th>Priority</th>
                    <th>Status</th>
                    <th>Created</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredTickets.map((ticket) => (
                    <tr key={ticket._id}>
                      <td>{ticket.customerName}</td>
                      <td>{ticket.subject}</td>
                      <td>{ticket.priority}</td>
                      <td>
                        <span className={`status ${ticket.status.toLowerCase().replace(" ", "-")}`}>
                          {ticket.status}
                        </span>
                      </td>
                      <td>
                        {new Date(ticket.createdAt).toLocaleDateString()}
                      </td>
                      <td>
                        <button
                          onClick={() => navigate(`/ticket/${ticket._id}`)}
                        >
                          View
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(ticket._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Dashboard;