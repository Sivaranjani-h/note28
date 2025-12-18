import { useState } from "react";
import { useNavigate } from "react-router-dom";

function UserHistory() {
  const [history] = useState(() => JSON.parse(localStorage.getItem("rechargeHistory") || "[]"));
  const navigate = useNavigate();

  const getTotalAmount = () => {
    return history.reduce((sum, item) => sum + parseInt(item.amount), 0);
  };

  const downloadStatement = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Date,Mobile Number,Operator,Amount,Status\n"
      + history.map(item => 
          `${item.date},${item.mobile},${item.operator},₹${item.amount},${item.status}`
        ).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "recharge_history.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="card">
      <h1 style={{ color: '#d32f2f', marginBottom: '10px' }}>
        My Recharge History
      </h1>
      
      <p style={{ color: '#f7ebebff', marginBottom: '30px' }}>
        Track all your recharge transactions
      </p>

      {history.length === 0 ? (
        <div style={{ 
          textAlign: 'center', 
          padding: '50px 20px',
          color: '#f61d1dff'
        }}>
          <h3>No recharge history found</h3>
          <p>Start recharging to see your transaction history here</p>
          <button 
            className="primary-btn"
            onClick={() => navigate("/plans")}
            style={{ marginTop: '20px' }}
          >
            Browse Plans
          </button>
        </div>
      ) : (
        <>
          <div style={{ overflowX: 'auto' }}>
            <table className="history-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Mobile Number</th>
                  <th>Operator</th>
                  <th>Amount</th>
                  <th>Plan Details</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {history.map((item) => (
                  <tr key={item.id}>
                    <td>{item.date}</td>
                    <td>{item.mobile}</td>
                    <td style={{ textTransform: 'capitalize' }}>{item.operator}</td>
                    <td>₹{item.amount}</td>
                    <td>
                      {item.plan ? (
                        <div style={{ fontSize: '12px' }}>
                          <div>{item.plan.duration}</div>
                          <div style={{ color: '#000000ff' }}>{item.plan.data}</div>
                        </div>
                      ) : (
                        'Custom Amount'
                      )}
                    </td>
                    <td>
                      <span className={`status-${item.status.toLowerCase()}`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ 
            marginTop: '30px', 
            padding: '20px',
            background: '#f8f9fa',
            borderRadius: '10px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '20px'
          }}>
            <div>
              <p style={{ margin: '5px 0', color: '#333', fontWeight: 'bold' }}>
                Total Recharges: {history.length}
              </p>
              <p style={{ margin: '5px 0', color: '#d32f2f', fontWeight: 'bold', fontSize: '18px' }}>
                Total Amount: ₹{getTotalAmount()}
              </p>
            </div>
            
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <button 
                className="secondary-btn" 
                onClick={downloadStatement}
                style={{ padding: '10px 20px' }}
              >
                Download Statement
              </button>
              <button 
                className="primary-btn"
                onClick={() => navigate("/recharge")}
                style={{ padding: '10px 20px' }}
              >
                New Recharge
              </button>
            </div>
          </div>

          <div style={{
            marginTop: '20px',
            padding: '15px',
            background: '#ffe6e6',
            borderRadius: '10px',
            fontSize: '14px',
            color: '#666'
          }}>
            <h4 style={{ color: '#d32f2f', margin: '0 0 10px 0' }}>
              Transaction Summary
            </h4>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
              <span>Completed: {history.filter(h => h.status === 'Completed').length}</span>
              <span>Pending: {history.filter(h => h.status === 'Pending').length}</span>
              <span>This Month: ₹{history.filter(h => new Date(h.date).getMonth() === new Date().getMonth()).reduce((sum, item) => sum + parseInt(item.amount), 0)}</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default UserHistory;