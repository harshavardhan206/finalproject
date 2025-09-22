import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
  Link,
} from "react-router-dom";
import "./app.css";

/* ---------------- DASHBOARDS ---------------- */
function DashboardLayout({ title, description }) {
  const navigate = useNavigate();
  return (
    <div className="container">
      <h2 className="title">{title}</h2>
      <p>{description}</p>
      <button id="clear-btn" onClick={() => navigate("/")}>
        Logout
      </button>
    </div>
  );
}

function AdminDashboard() {
  return (
    <DashboardLayout
      title="Admin Dashboard"
      description="Manage users, oversee platform activities, and update content."
    />
  );
}

function InvestorDashboard() {
  return (
    <DashboardLayout
      title="Investor Dashboard"
      description="Explore and track your mutual fund investments."
    />
  );
}

function AdvisorDashboard() {
  return (
    <DashboardLayout
      title="Financial Advisor Dashboard"
      description="Provide advice, guidance, and educational content to investors."
    />
  );
}

function AnalystDashboard() {
  return (
    <DashboardLayout
      title="Data Analyst Dashboard"
      description="Analyze financial data and generate reports for decision-making."
    />
  );
}

/* ---------------- AUTH PAGE ---------------- */
function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [loginData, setLoginData] = useState({
    emailOrPhone: "",
    password: "",
    role: "Investor",
  });

  const [signupData, setSignupData] = useState({
    firstName: "",
    lastName: "",
    emailOrPhone: "",
    password: "",
    confirmPassword: "",
    role: "Investor",
  });

  const navigate = useNavigate();

  const handleLoginChange = (e) =>
    setLoginData({ ...loginData, [e.target.name]: e.target.value });

  const handleSignupChange = (e) =>
    setSignupData({ ...signupData, [e.target.name]: e.target.value });

  const redirectToDashboard = (role) => {
    if (role === "Admin") navigate("/admin");
    else if (role === "Investor") navigate("/investor");
    else if (role === "Financial Advisor") navigate("/advisor");
    else if (role === "Data Analyst") navigate("/analyst");
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    alert(`Logged in as ${loginData.role}`);
    redirectToDashboard(loginData.role);
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    if (signupData.password !== signupData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    alert(
      `Welcome ${signupData.firstName} ${signupData.lastName}! Role: ${signupData.role}`
    );
    redirectToDashboard(signupData.role);
  };

  const handleClearSignup = () => {
    setSignupData({
      firstName: "",
      lastName: "",
      emailOrPhone: "",
      password: "",
      confirmPassword: "",
      role: "Investor",
    });
  };

  return (
    <div className="container">
      <img
        src="https://img.icons8.com/fluency/96/money.png"
        alt="Mutual Funds Logo"
        className="logo"
      />

      {isLogin ? (
        <>
          <h2 className="title">Sign In</h2>
          <form onSubmit={handleLoginSubmit}>
            <input
              type="text"
              name="emailOrPhone"
              placeholder="Email or Phone"
              value={loginData.emailOrPhone}
              onChange={handleLoginChange}
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={loginData.password}
              onChange={handleLoginChange}
              required
            />

            {/* Role Dropdown */}
            <select
              name="role"
              value={loginData.role}
              onChange={handleLoginChange}
              required
            >
              <option value="Admin">Admin</option>
              <option value="Investor">Investor</option>
              <option value="Financial Advisor">Financial Advisor</option>
              <option value="Data Analyst">Data Analyst</option>
            </select>

            <button id="login-btn" type="submit">
              Login
            </button>
          </form>
          <a className="switch-link" onClick={() => setIsLogin(false)}>
            Don't have an account? Sign Up
          </a>
        </>
      ) : (
        <>
          <h2 className="title">Sign Up</h2>
          <form onSubmit={handleSignupSubmit}>
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              value={signupData.firstName}
              onChange={handleSignupChange}
              required
            />
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={signupData.lastName}
              onChange={handleSignupChange}
              required
            />
            <input
              type="text"
              name="emailOrPhone"
              placeholder="Email or Phone"
              value={signupData.emailOrPhone}
              onChange={handleSignupChange}
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={signupData.password}
              onChange={handleSignupChange}
              required
            />
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={signupData.confirmPassword}
              onChange={handleSignupChange}
              required
            />

            {/* Role Dropdown */}
            <select
              name="role"
              value={signupData.role}
              onChange={handleSignupChange}
              required
            >
              <option value="Admin">Admin</option>
              <option value="Investor">Investor</option>
              <option value="Financial Advisor">Financial Advisor</option>
              <option value="Data Analyst">Data Analyst</option>
            </select>

            <button id="signup-btn" type="submit">
              Sign Up
            </button>
            <button id="clear-btn" type="button" onClick={handleClearSignup}>
              Clear
            </button>
          </form>
          <a className="switch-link" onClick={() => setIsLogin(true)}>
            Already have an account? Sign In
          </a>
        </>
      )}
    </div>
  );
}

/* ---------------- MAIN APP ---------------- */
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AuthPage />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/investor" element={<InvestorDashboard />} />
        <Route path="/advisor" element={<AdvisorDashboard />} />
        <Route path="/analyst" element={<AnalystDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
