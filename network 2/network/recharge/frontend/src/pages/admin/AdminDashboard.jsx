import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const [stats] = useState(() => {
    const history = JSON.parse(localStorage.getItem("rechargeHistory") || "[]");
    const allRecharges = JSON.parse(localStorage.getItem("allRecharges") || "[]");
    const combinedHistory = [...history, ...allRecharges];
    
    return {
      totalUsers: 150,
      totalRecharges: combinedHistory.length,
      totalRevenue: combinedHistory.reduce((sum, item) => sum + parseInt(item.amount || 0), 0),
      totalPlans: 6
    };
  });
  
  const [recentRecharges] = useState(() => {
    const history = JSON.parse(localStorage.getItem("rechargeHistory") || "[]");
    const allRecharges = JSON.parse(localStorage.getItem("allRecharges") || "[]");
    const combinedHistory = [...history, ...allRecharges];
    return combinedHistory.slice(0, 5);
  });
  
  const navigate = useNavigate();

  return (
    <div className="card">
      <h1 style={{ color: '#d32f2f', marginBottom: '10px' }}>
        Admin Dashboard
      </h1>
      
      <p style={{ color: '#666', marginBottom: '40px' }}>
        Welcome to the admin control panel
      </p>

      {/* Stats Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '20px',
        marginBottom: '40px'
      }}>
        <div style={{
          background: 'linear-gradient(135deg, #d32f2f, #b71c1c)',
          color: 'white',
          padding: '25px',
          borderRadius: '15px',
          textAlign: 'center'
        }}>
          <h3 style={{ margin: '0 0 10px 0', fontSize: '32px' }}>
            {stats.totalUsers}
          </h3>
          <p style={{ margin: 0, opacity: 0.9 }}>Total Users</p>
        </div>

        <div style={{
          background: 'linear-gradient(135deg, #4CAF50, #388E3C)',
          color: 'white',
          padding: '25px',
          borderRadius: '15px',
          textAlign: 'center'
        }}>
          <h3 style={{ margin: '0 0 10px 0', fontSize: '32px' }}>
            {stats.totalRecharges}
          </h3>
          <p style={{ margin: 0, opacity: 0.9 }}>Total Recharges</p>
        </div>

        <div style={{
          background: 'linear-gradient(135deg, #FF9800, #F57C00)',
          color: 'white',
          padding: '25px',
          borderRadius: '15px',
          textAlign: 'center'
        }}>
          <h3 style={{ margin: '0 0 10px 0', fontSize: '32px' }}>
            ₹{stats.totalRevenue}
          </h3>
          <p style={{ margin: 0, opacity: 0.9 }}>Total Revenue</p>
        </div>

        <div style={{
          background: 'linear-gradient(135deg, #9C27B0, #7B1FA2)',
          color: 'white',
          padding: '25px',
          borderRadius: '15px',
          textAlign: 'center'
        }}>
          <h3 style={{ margin: '0 0 10px 0', fontSize: '32px' }}>
            {stats.totalPlans}
          </h3>
          <p style={{ margin: 0, opacity: 0.9 }}>Active Plans</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{
        background: '#f8f9fa',
        padding: '25px',
        borderRadius: '15px',
        marginBottom: '30px'
      }}>
        <h3 style={{ color: '#d32f2f', marginBottom: '20px' }}>
          Quick Actions
        </h3>
        
        <div style={{
          display: 'flex',
          gap: '15px',
          flexWrap: 'wrap',
          justifyContent: 'center'
        }}>
          <button 
            className="primary-btn"
            onClick={() => navigate("/admin/plans")}
            style={{ padding: '12px 25px' }}
          >
            Manage Plans
          </button>
          
          <button 
            className="secondary-btn"
            onClick={() => navigate("/admin/recharges")}
            style={{ padding: '12px 25px' }}
          >
            View All Recharges
          </button>
          
          <button 
            className="secondary-btn"
            style={{ padding: '12px 25px' }}
          >
            User Management
          </button>
          
          <button 
            className="secondary-btn"
            style={{ padding: '12px 25px' }}
          >
            Reports
          </button>
        </div>
      </div>

      {/* Recent Recharges */}
      <div style={{
        background: '#fff5f5',
        padding: '25px',
        borderRadius: '15px'
      }}>
        <h3 style={{ color: '#d32f2f', marginBottom: '20px' }}>
          Recent Recharges
        </h3>
        
        {recentRecharges.length === 0 ? (
          <p style={{ color: '#666', textAlign: 'center', padding: '20px' }}>
            No recent recharges found
          </p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{
              width: '100%',
              borderCollapse: 'collapse'
            }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #ddd' }}>
                  <th style={{ padding: '10px', textAlign: 'left', color: '#d32f2f' }}>Date</th>
                  <th style={{ padding: '10px', textAlign: 'left', color: '#d32f2f' }}>Mobile</th>
                  <th style={{ padding: '10px', textAlign: 'left', color: '#d32f2f' }}>Amount</th>
                  <th style={{ padding: '10px', textAlign: 'left', color: '#d32f2f' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentRecharges.map((recharge, index) => (
                  <tr key={index} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '10px' }}>{recharge.date}</td>
                    <td style={{ padding: '10px' }}>{recharge.mobile}</td>
                    <td style={{ padding: '10px' }}>₹{recharge.amount}</td>
                    <td style={{ padding: '10px' }}>
                      <span style={{
                        color: recharge.status === 'Completed' ? '#4CAF50' : '#FF9800',
                        fontWeight: 'bold'
                      }}>
                        {recharge.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <button 
            className="secondary-btn"
            onClick={() => navigate("/admin/recharges")}
            style={{ padding: '10px 20px' }}
          >
            View All Recharges
          </button>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;