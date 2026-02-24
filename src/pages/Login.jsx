import React, { useState } from "react";
import "./Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [keepSignedIn, setKeepSignedIn] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Signed in as ${email}`);
  };

  return (
    <div className="login-page">
      <div className="login-box">
        {/* Tabs */}
        <div className="tabs">
          <button className="active">Login</button>
          <button>Create Account</button>
        </div>

        <h2>Welcome back!</h2>
        <p>Please enter your details to access your skincare routine.</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              placeholder="Enter your gmail"
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              placeholder="********"
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
            />
            <a href="#" className="forgot">Forgot password?</a>
          </div>

          <div className="checkbox">
            <input 
              type="checkbox" 
              checked={keepSignedIn} 
              onChange={() => setKeepSignedIn(!keepSignedIn)} 
            />
            <span>Keep me signed in for 30 days</span>
          </div>

          <button type="submit" className="signin-btn">Sign In</button>
        </form>

        <div className="divider">OR CONTINUE WITH</div>
        <div className="social-login">
          <button className="google-btn">Google</button>
          <button className="fb-btn">Facebook</button>
        </div>

        <p className="terms">
          By continuing, you agree to our <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
        </p>
      </div>
    </div>
  );
};

export default Login;
