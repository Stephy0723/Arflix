import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/navbar.css";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <h1 className="logo" onClick={() => navigate("/home")}>
        ARFLIX
      </h1>

      <div className="nav-right">
        {user ? (
          <div className="user-menu">
            <div className="user-avatar">
              {user.name.charAt(0)}
            </div>

            <span className="username">{user.name}</span>

            <div className="dropdown">
              <button>Profile</button>
              <button>Settings</button>
              <button
                onClick={() => {
                  logout();
                  navigate("/");
                }}
              >
                Logout
              </button>
            </div>
          </div>
        ) : (
          <button
            className="login-btn"
            onClick={() => navigate("/")}
          >
            Sign In
          </button>
        )}
      </div>
    </nav>
  );
}
