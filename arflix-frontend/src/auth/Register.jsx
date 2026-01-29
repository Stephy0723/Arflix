import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

export default function Register() {
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    navigate("/"); // vuelve al login
  };

  return (
    <div className="auth-container">
      <h1>ARFLIX</h1>

      <form className="auth-box" onSubmit={handleRegister}>
        <h2>Sign Up</h2>

        <input type="text" placeholder="Name" required />
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />

        <button type="submit">Create Account</button>

        <p>
          Already have an account?{" "}
          <span onClick={() => navigate("/")}>
            Sign in
          </span>
        </p>
      </form>
    </div>
  );
}
