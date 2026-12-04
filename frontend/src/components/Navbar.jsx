
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h2 onClick={() => navigate("/")}>SupportDesk</h2>

      <div>
        <button onClick={() => navigate("/")}>Dashboard</button>
        <button onClick={() => navigate("/create-ticket")}>
          Create Ticket
        </button>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;
