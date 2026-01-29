import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/auth.css";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = (e) => {
    e.preventDefault();

    const userData = {
      name: "Tephy", // mock
      email: "tephy@arflix.com"
    };

    login(userData);
    navigate("/home");
  };

  return (
    <div className="auth-container">
      <h1>ARFLIX</h1>

      <form className="auth-box" onSubmit={handleLogin}>
        <h2>Sign In</h2>

        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />

        <button type="submit">Sign In</button>

        <p>
          New to Arflix?{" "}
          <span onClick={() => navigate("/register")}>
            Sign up now
          </span>
        </p>
      </form>
    </div>
  );
}
