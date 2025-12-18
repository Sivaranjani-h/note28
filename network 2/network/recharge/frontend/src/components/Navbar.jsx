import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const [userRole, setUserRole] = useState(() => localStorage.getItem("userRole"));
  const [isLoggedIn, setIsLoggedIn] = useState(() => localStorage.getItem("isLoggedIn") === "true");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userName");
    setUserRole(null);
    setIsLoggedIn(false);
    navigate("/");
  };

  return (
    <div className="navbar">
      <Link to="/">Home</Link>
      
      {!isLoggedIn ? (
        <>
          <Link to="/signup">Signup</Link>
          <Link to="/login">Login</Link>
        </>
      ) : userRole === "admin" ? (
        <>
          <Link to="/admin">Dashboard</Link>
          <Link to="/admin/plans">Manage Plans</Link>
          <Link to="/admin/recharges">All Recharges</Link>
          <button 
            onClick={handleLogout}
            style={{
              background: 'transparent',
              border: '1px solid white',
              color: 'white',
              padding: '8px 16px',
              borderRadius: '5px',
              cursor: 'pointer',
              margin: 0
            }}
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <Link to="/plans">Plans</Link>
          <Link to="/recharge">Recharge</Link>
          <Link to="/history">History</Link>
          <button 
            onClick={handleLogout}
            style={{
              background: 'transparent',
              border: '1px solid white',
              color: 'white',
              padding: '8px 16px',
              borderRadius: '5px',
              cursor: 'pointer',
              margin: 0
            }}
          >
            Logout
          </button>
        </>
      )}
    </div>
  );
}

export default Navbar;