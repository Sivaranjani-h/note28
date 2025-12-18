import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [role, setRole] = useState("user");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: ""
  });
  const navigate = useNavigate();

  const handleSignup = () => {
    // Store signup data but don't log in yet
    localStorage.setItem("signupData", JSON.stringify({...formData, role}));
    alert("Account created successfully! Please login to continue.");
    navigate("/login");
  };

  return (
    <div className="card" style={{ maxWidth: '600px', margin: '50px auto' }}>
      <h1 style={{ color: '#d32f2f', marginBottom: '10px' }}>
        Create Account
      </h1>
      
      <p style={{ color: '#fffdfdff', marginBottom: '30px' }}>
        Join SmartTopUp in seconds
      </p>

      <div style={{ maxWidth: '400px', margin: '0 auto' }}>
        <input 
          placeholder="Full Name" 
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          style={{ width: '100%', margin: '15px 0' }}
        />
        
        <input 
          placeholder="Email Address" 
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
          style={{ width: '100%', margin: '15px 0' }}
        />
        
        <input 
          placeholder="Mobile Number" 
          type="tel"
          value={formData.mobile}
          onChange={(e) => setFormData({...formData, mobile: e.target.value})}
          style={{ width: '100%', margin: '15px 0' }}
        />
        
        <input 
          type="password" 
          placeholder="Password" 
          value={formData.password}
          onChange={(e) => setFormData({...formData, password: e.target.value})}
          style={{ width: '100%', margin: '15px 0' }}
        />
        
        <input 
          type="password" 
          placeholder="Confirm Password" 
          value={formData.confirmPassword}
          onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
          style={{ width: '100%', margin: '15px 0' }}
        />

        <div style={{ margin: '30px 0' }}>
          <h3 style={{ color: '#f7f6f6ff', marginBottom: '20px' }}>
            Select Account Type
          </h3>
          
          <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
            <div
              onClick={() => setRole("user")}
              style={{
                border: role === "user" ? "3px solid #d32f2f" : "2px solid #ddd",
                borderRadius: "10px",
                padding: "20px",
                cursor: "pointer",
                textAlign: "center",
                minWidth: "150px",
                background: role === "user" ? "#ffe6e6" : "white",
                transition: "all 0.3s"
              }}
            >
              <h4 style={{ margin: "0", color: role === "user" ? "#d32f2f" : "#333" }}>
                User Account
              </h4>
              <p style={{ fontSize: "14px", color: "#d32f2f", marginTop: "5px" }}>
                Browse & recharge
              </p>
            </div>

            <div
              onClick={() => setRole("admin")}
              style={{
                border: role === "admin" ? "3px solid #d32f2f" : "2px solid #ddd",
                borderRadius: "10px",
                padding: "20px",
                cursor: "pointer",
                textAlign: "center",
                minWidth: "150px",
                background: role === "admin" ? "#ffe6e6" : "white",
                transition: "all 0.3s"
              }}
            >
              <h4 style={{ margin: "0", color: role === "admin" ? "#d32f2f" : "#333" }}>
                Admin Account
              </h4>
              <p style={{ fontSize: "14px", color: "#0c0c0cff", marginTop: "5px" }}>
                Manage plans & users
              </p>
            </div>
          </div>
          
          <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '14px', color: '#f1ebebff' }}>
            Currently selected: <strong style={{ color: '#d32f2f' }}>{role.toUpperCase()}</strong>
          </div>
        </div>

        <button 
          className="primary-btn" 
          onClick={handleSignup}
          style={{ width: '100%', padding: '15px', fontSize: '16px', marginTop: '10px' }}
        >
          Sign Up as {role === "user" ? "User" : "Admin"}
        </button>

        <div style={{ textAlign: 'center', marginTop: '20px', color: '#f4f0f0ff', fontSize: '14px' }}>
          Already have an account? 
          <span 
            onClick={() => navigate("/login")}
            style={{ color: '#d32f2f', cursor: 'pointer', marginLeft: '5px', fontWeight: 'bold' }}
          >
            Login here
          </span>
        </div>
      </div>
    </div>
  );
}

export default Signup;
