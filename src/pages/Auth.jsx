
import { useState } from "react";
import {
  LockKeyhole,
  Mail,
  User,
  Eye,
  EyeOff,
  ArrowRight,
  Zap
} from "lucide-react";

import "./Auth.css";

function Auth() {
  const [isRegister, setIsRegister] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    alert(
      isRegister
        ? "Registration page is working!"
        : "Login page is working!"
    );
  }

  return (
    <div className="auth-page">

      <div className="auth-brand">
        <div className="auth-logo">K</div>

        <div>
          <h2>KOLAPEX</h2>
          <span>GRID PLATFORM</span>
        </div>
      </div>

      <div className="auth-container">

        <div className="auth-left">

          <div className="auth-tag">
            <Zap size={16} />
            ONE CONNECTED ECOSYSTEM
          </div>

          <h1>
            Everything
            <br />
            connected.
            <br />
            <span>One platform.</span>
          </h1>

          <p>
            Welcome to KOLAPEX GRID.
            Explore energy, business,
            communication and smart technology
            in one digital ecosystem.
          </p>

          <div className="auth-features">
            <div>01 — GRID ENERGY</div>
            <div>02 — GRID BUSINESS</div>
            <div>03 — GRID CONNECT</div>
            <div>04 — GRID SMART</div>
          </div>

        </div>

        <div className="auth-card">

          <div className="auth-card-heading">

            <span className="auth-small-label">
              YOUR ACCOUNT
            </span>

            <h2>
              {isRegister ? "Create account" : "Welcome back"}
            </h2>

            <p>
              {isRegister
                ? "Create your KOLAPEX GRID account."
                : "Sign in to access your dashboard."}
            </p>

          </div>

          <form onSubmit={handleSubmit}>

            {isRegister && (
              <div className="auth-field">
                <label>FULL NAME</label>

                <div className="auth-input">
                  <User size={18} />

                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              </div>
            )}

            <div className="auth-field">

              <label>EMAIL ADDRESS</label>

              <div className="auth-input">
                <Mail size={18} />

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

            </div>

            <div className="auth-field">

              <label>PASSWORD</label>

              <div className="auth-input">
                <LockKeyhole size={18} />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  minLength={6}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword
                    ? <EyeOff size={18} />
                    : <Eye size={18} />}
                </button>

              </div>

            </div>

            <button className="auth-submit" type="submit">
              {isRegister ? "Create Account" : "Sign In"}
              <ArrowRight size={18} />
            </button>

          </form>

          <div className="auth-switch">

            {isRegister
              ? "Already have an account?"
              : "Don't have an account?"}

            <button
              onClick={() => setIsRegister(!isRegister)}
              type="button"
            >
              {isRegister ? "Sign in" : "Register"}
            </button>

          </div>

          <div className="auth-security">
            <LockKeyhole size={14} />
            KOLAPEX GRID ACCOUNT ACCESS
          </div>

        </div>

      </div>

      <footer className="auth-footer">
        © 2026 KOLAPEX GRID. ALL RIGHTS RESERVED.
      </footer>

    </div>
  );
}

export default Auth;