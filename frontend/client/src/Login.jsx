// LOGIN.JSX

import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const loginUser = async () => {

    try {

      const response = await axios.post(
        "http://127.0.0.1:5000/login",
        {
          email,
          password
        }
      );

      const data = response.data;

      alert(data.message);

      if(data.success){

        navigate("/dashboard");

      }

    }

    catch (error) {

      console.log(error);

      alert("Login failed");

    }

  };

  return (

    <div className="auth-page">

      <div className="auth-card">

        <div className="logo-section">

          <div className="logo-circle">
            PG
          </div>

          <h1>PrepGenius AI</h1>

          <p>
            Crack your dream company interviews
          </p>

        </div>

        <h2 className="auth-title">
          Welcome Back
        </h2>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          className="auth-input"
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          className="auth-input"
        />

        <button
          onClick={loginUser}
          className="auth-button"
        >
          Login
        </button>

        <p className="auth-bottom-text">

          Don't have an account?

          <Link to="/signup" className="auth-link">
            Signup
          </Link>

        </p>

      </div>

    </div>

  );

}

export default Login;