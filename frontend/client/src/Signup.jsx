// SIGNUP.JSX

import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

function Signup() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const signupUser = async () => {

    try {

      const response = await axios.post(
        "http://127.0.0.1:5000/signup",
        {
          name,
          email,
          password
        }
      );

      const data = response.data;

      alert(data.message);

      if(data.success){

        navigate("/");

      }

    }

    catch (error) {

      console.log(error);

      alert("Signup failed");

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
            AI Powered Interview Preparation
          </p>

        </div>

        <h2 className="auth-title">
          Create Account
        </h2>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
          className="auth-input"
        />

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
          onClick={signupUser}
          className="auth-button"
        >
          Signup
        </button>

        <p className="auth-bottom-text">

          Already have an account?

          <Link to="/" className="auth-link">
            Login
          </Link>

        </p>

      </div>

    </div>

  );

}

export default Signup;