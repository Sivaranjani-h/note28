import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "user"
  });
  const navigate = useNavigate();

  const handleLogin = () => {
    localStorage.setItem("userRole", formData.role);
    localStorage.setItem("isLoggedIn", "true");
    
    if (formData.role === "user") {
      navigate("/plans");
    } else {
      navigate("/admin");
    }
  };

  return (
    <div className="card" style={{ maxWidth: '500px', margin: '50px auto' }}>
      <h1 style={{ color: '#d32f2f', marginBottom: '10px' }}>
        Welcome Back
      </h1>
      
      <p style={{ color: '#fffefeff', marginBottom: '30px' }}>
        Sign in to your account
      </p>

      <div style={{ maxWidth: '400px', margin: '0 auto' }}>
        <input 
          placeholder="Email Address" 
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
          style={{ width: '100%', margin: '15px 0' }}
        />
        
        <input 
          type="password" 
          placeholder="Password" 
          value={formData.password}
          onChange={(e) => setFormData({...formData, password: e.target.value})}
          style={{ width: '100%', margin: '15px 0' }}
        />

        <div style={{ margin: '30px 0' }}>
          <h3 style={{ color: '#f6f3f3ff', marginBottom: '20px' }}>
            Login As
          </h3>
          
          <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
            <div
              onClick={() => setFormData({...formData, role: "user"})}
              style={{
                border: formData.role === "user" ? "3px solid #d32f2f" : "2px solid #ddd",
                borderRadius: "10px",
                padding: "20px",
                cursor: "pointer",
                textAlign: "center",
                minWidth: "150px",
                background: formData.role === "user" ? "#ffe6e6" : "white",
                transition: "all 0.3s"
              }}
            >
              <h4 style={{ margin: "0", color: formData.role === "user" ? "#d32f2f" : "#333" }}>
                User
              </h4>
              <p style={{ fontSize: "14px", color: "#d32f2f", marginTop: "5px" }}>
                Access plans & recharge
              </p>
            </div>

            <div
              onClick={() => setFormData({...formData, role: "admin"})}
              style={{
                border: formData.role === "admin" ? "3px solid #d32f2f" : "2px solid #ddd",
                borderRadius: "10px",
                padding: "20px",
                cursor: "pointer",
                textAlign: "center",
                minWidth: "150px",
                background: formData.role === "admin" ? "#ffe6e6" : "white",
                transition: "all 0.3s"
              }}
            >
              <h4 style={{ margin: "0", color: formData.role === "admin" ? "#d32f2f" : "#333" }}>
                Admin
              </h4>
              <p style={{ fontSize: "14px", color: "#100f0fff", marginTop: "5px" }}>
                Manage system
              </p>
            </div>
          </div>
        </div>

        <button 
          className="primary-btn" 
          onClick={handleLogin}
          style={{ width: '100%', padding: '15px', fontSize: '16px', marginTop: '10px' }}
        >
          Login as {formData.role === "user" ? "User" : "Admin"}
        </button>

        <div style={{ textAlign: 'center', marginTop: '20px', color: '#f1f1f1ff', fontSize: '14px' }}>
          Don't have an account? 
          <span 
            onClick={() => navigate("/signup")}
            style={{ color: '#d32f2f', cursor: 'pointer', marginLeft: '5px', fontWeight: 'bold' }}
          >
            Sign up here
          </span>
        </div>

        <div style={{ 
          marginTop: '30px', 
          padding: '15px', 
          background: '#f8f9fa',
          borderRadius: '10px',
          fontSize: '14px',
          color: '#666'
        }}>
          <p style={{ margin: '5px 0' }}>
            <strong>Demo Credentials:</strong>
          </p>
          <p style={{ margin: '5px 0' }}>
            User: user@demo.com / password123
          </p>
          <p style={{ margin: '5px 0' }}>
            Admin: admin@demo.com / admin123
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;