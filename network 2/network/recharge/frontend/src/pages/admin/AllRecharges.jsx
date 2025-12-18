import { useState, useEffect } from "react";

function AllRecharges() {
  const [allRecharges, setAllRecharges] = useState(() => {
    const userHistory = JSON.parse(localStorage.getItem("rechargeHistory") || "[]");
    const demoRecharges = [
      {
        id: 1001,
        mobile: "9876543210",
        operator: "airtel",
        amount: "199",
        date: "2024-01-15",
        status: "Completed",
        plan: { duration: "28 Days", data: "2 GB/day" },
        userId: "user1"
      },
      {
        id: 1002,
        mobile: "9123456789",
        operator: "jio",
        amount: "399",
        date: "2024-01-14",
        status: "Completed",
        plan: { duration: "56 Days", data: "1.5 GB/day" },
        userId: "user2"
      },
      {
        id: 1003,
        mobile: "9988776655",
        operator: "vi",
        amount: "599",
        date: "2024-01-13",
        status: "Pending",
        plan: { duration: "84 Days", data: "3 GB/day" },
        userId: "user3"
      },
      {
        id: 1004,
        mobile: "9555444333",
        operator: "bsnl",
        amount: "149",
        date: "2024-01-12",
        status: "Completed",
        plan: { duration: "24 Days", data: "1 GB/day" },
        userId: "user4"
      },
      {
        id: 1005,
        mobile: "9777888999",
        operator: "airtel",
        amount: "299",
        date: "2024-01-11",
        status: "Completed",
        plan: { duration: "30 Days", data: "3 GB/day" },
        userId: "user5"
      }
    ];
    return [...userHistory, ...demoRecharges];
  });
  
  const [filteredRecharges, setFilteredRecharges] = useState(() => {
    const userHistory = JSON.parse(localStorage.getItem("rechargeHistory") || "[]");
    const demoRecharges = [
      {
        id: 1001,
        mobile: "9876543210",
        operator: "airtel",
        amount: "199",
        date: "2024-01-15",
        status: "Completed",
        plan: { duration: "28 Days", data: "2 GB/day" },
        userId: "user1"
      },
      {
        id: 1002,
        mobile: "9123456789",
        operator: "jio",
        amount: "399",
        date: "2024-01-14",
        status: "Completed",
        plan: { duration: "56 Days", data: "1.5 GB/day" },
        userId: "user2"
      },
      {
        id: 1003,
        mobile: "9988776655",
        operator: "vi",
        amount: "599",
        date: "2024-01-13",
        status: "Pending",
        plan: { duration: "84 Days", data: "3 GB/day" },
        userId: "user3"
      },
      {
        id: 1004,
        mobile: "9555444333",
        operator: "bsnl",
        amount: "149",
        date: "2024-01-12",
        status: "Completed",
        plan: { duration: "24 Days", data: "1 GB/day" },
        userId: "user4"
      },
      {
        id: 1005,
        mobile: "9777888999",
        operator: "airtel",
        amount: "299",
        date: "2024-01-11",
        status: "Completed",
        plan: { duration: "30 Days", data: "3 GB/day" },
        userId: "user5"
      }
    ];
    return [...userHistory, ...demoRecharges];
  });
  
  const [filters, setFilters] = useState({
    status: "",
    operator: "",
    dateFrom: "",
    dateTo: ""
  });
  
  const [stats] = useState(() => {
    const userHistory = JSON.parse(localStorage.getItem("rechargeHistory") || "[]");
    const demoRecharges = [
      {
        id: 1001,
        mobile: "9876543210",
        operator: "airtel",
        amount: "199",
        date: "2024-01-15",
        status: "Completed",
        plan: { duration: "28 Days", data: "2 GB/day" },
        userId: "user1"
      },
      {
        id: 1002,
        mobile: "9123456789",
        operator: "jio",
        amount: "399",
        date: "2024-01-14",
        status: "Completed",
        plan: { duration: "56 Days", data: "1.5 GB/day" },
        userId: "user2"
      },
      {
        id: 1003,
        mobile: "9988776655",
        operator: "vi",
        amount: "599",
        date: "2024-01-13",
        status: "Pending",
        plan: { duration: "84 Days", data: "3 GB/day" },
        userId: "user3"
      },
      {
        id: 1004,
        mobile: "9555444333",
        operator: "bsnl",
        amount: "149",
        date: "2024-01-12",
        status: "Completed",
        plan: { duration: "24 Days", data: "1 GB/day" },
        userId: "user4"
      },
      {
        id: 1005,
        mobile: "9777888999",
        operator: "airtel",
        amount: "299",
        date: "2024-01-11",
        status: "Completed",
        plan: { duration: "30 Days", data: "3 GB/day" },
        userId: "user5"
      }
    ];
    const combinedRecharges = [...userHistory, ...demoRecharges];
    const completed = combinedRecharges.filter(r => r.status === 'Completed').length;
    const pending = combinedRecharges.filter(r => r.status === 'Pending').length;
    const totalAmount = combinedRecharges.reduce((sum, r) => sum + parseInt(r.amount || 0), 0);
    
    return {
      total: combinedRecharges.length,
      completed,
      pending,
      totalAmount
    };
  });

  useEffect(() => {
    let filtered = allRecharges;

    if (filters.status) {
      filtered = filtered.filter(r => r.status === filters.status);
    }

    if (filters.operator) {
      filtered = filtered.filter(r => r.operator === filters.operator);
    }

    if (filters.dateFrom) {
      filtered = filtered.filter(r => r.date >= filters.dateFrom);
    }

    if (filters.dateTo) {
      filtered = filtered.filter(r => r.date <= filters.dateTo);
    }

    setFilteredRecharges(filtered);
  }, [filters, allRecharges]);

  const exportToCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Date,Mobile,Operator,Amount,Status,Plan\n"
      + filteredRecharges.map(item => 
          `${item.date},${item.mobile},${item.operator},₹${item.amount},${item.status},"${item.plan ? item.plan.duration : 'Custom'}"`
        ).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "all_recharges.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const updateStatus = (rechargeId, newStatus) => {
    const updatedRecharges = allRecharges.map(r => 
      r.id === rechargeId ? { ...r, status: newStatus } : r
    );
    setAllRecharges(updatedRecharges);
    
    // Update localStorage if it's a user recharge
    const userHistory = JSON.parse(localStorage.getItem("rechargeHistory") || "[]");
    const updatedUserHistory = userHistory.map(r => 
      r.id === rechargeId ? { ...r, status: newStatus } : r
    );
    localStorage.setItem("rechargeHistory", JSON.stringify(updatedUserHistory));
  };

  return (
    <div className="card">
      <h1 style={{ color: '#d32f2f', marginBottom: '10px' }}>
        All Recharge History
      </h1>
      
      <p style={{ color: '#666', marginBottom: '30px' }}>
        Monitor and manage all user recharges
      </p>

      {/* Stats Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap: '15px',
        marginBottom: '30px'
      }}>
        <div style={{
          background: 'linear-gradient(135deg, #d32f2f, #b71c1c)',
          color: 'white',
          padding: '20px',
          borderRadius: '10px',
          textAlign: 'center'
        }}>
          <h3 style={{ margin: '0 0 5px 0', fontSize: '24px' }}>{stats.total}</h3>
          <p style={{ margin: 0, fontSize: '14px' }}>Total Recharges</p>
        </div>

        <div style={{
          background: 'linear-gradient(135deg, #4CAF50, #388E3C)',
          color: 'white',
          padding: '20px',
          borderRadius: '10px',
          textAlign: 'center'
        }}>
          <h3 style={{ margin: '0 0 5px 0', fontSize: '24px' }}>{stats.completed}</h3>
          <p style={{ margin: 0, fontSize: '14px' }}>Completed</p>
        </div>

        <div style={{
          background: 'linear-gradient(135deg, #FF9800, #F57C00)',
          color: 'white',
          padding: '20px',
          borderRadius: '10px',
          textAlign: 'center'
        }}>
          <h3 style={{ margin: '0 0 5px 0', fontSize: '24px' }}>{stats.pending}</h3>
          <p style={{ margin: 0, fontSize: '14px' }}>Pending</p>
        </div>

        <div style={{
          background: 'linear-gradient(135deg, #9C27B0, #7B1FA2)',
          color: 'white',
          padding: '20px',
          borderRadius: '10px',
          textAlign: 'center'
        }}>
          <h3 style={{ margin: '0 0 5px 0', fontSize: '24px' }}>₹{stats.totalAmount}</h3>
          <p style={{ margin: 0, fontSize: '14px' }}>Total Revenue</p>
        </div>
      </div>

      {/* Filters */}
      <div style={{
        background: '#f8f9fa',
        padding: '20px',
        borderRadius: '10px',
        marginBottom: '30px'
      }}>
        <h3 style={{ color: '#d32f2f', marginBottom: '15px' }}>Filters</h3>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '15px'
        }}>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              Status
            </label>
            <select
              value={filters.status}
              onChange={(e) => setFilters({...filters, status: e.target.value})}
              style={{ width: '100%' }}
            >
              <option value="">All Status</option>
              <option value="Completed">Completed</option>
              <option value="Pending">Pending</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              Operator
            </label>
            <select
              value={filters.operator}
              onChange={(e) => setFilters({...filters, operator: e.target.value})}
              style={{ width: '100%' }}
            >
              <option value="">All Operators</option>
              <option value="airtel">Airtel</option>
              <option value="jio">Jio</option>
              <option value="vi">Vi</option>
              <option value="bsnl">BSNL</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              From Date
            </label>
            <input
              type="date"
              value={filters.dateFrom}
              onChange={(e) => setFilters({...filters, dateFrom: e.target.value})}
              style={{ width: '100%' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              To Date
            </label>
            <input
              type="date"
              value={filters.dateTo}
              onChange={(e) => setFilters({...filters, dateTo: e.target.value})}
              style={{ width: '100%' }}
            />
          </div>
        </div>

        <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
          <button 
            className="secondary-btn"
            onClick={() => setFilters({ status: "", operator: "", dateFrom: "", dateTo: "" })}
          >
            Clear Filters
          </button>
          <button 
            className="primary-btn"
            onClick={exportToCSV}
          >
            Export CSV
          </button>
        </div>
      </div>

      {/* Recharges Table */}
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
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredRecharges.map((recharge) => (
              <tr key={recharge.id}>
                <td>{recharge.date}</td>
                <td>{recharge.mobile}</td>
                <td style={{ textTransform: 'capitalize' }}>{recharge.operator}</td>
                <td>₹{recharge.amount}</td>
                <td>
                  {recharge.plan ? (
                    <div style={{ fontSize: '12px' }}>
                      <div>{recharge.plan.duration}</div>
                      <div style={{ color: '#666' }}>{recharge.plan.data}</div>
                    </div>
                  ) : (
                    'Custom Amount'
                  )}
                </td>
                <td>
                  <span className={`status-${recharge.status.toLowerCase()}`}>
                    {recharge.status}
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: '5px' }}>
                    {recharge.status === 'Pending' && (
                      <button
                        onClick={() => updateStatus(recharge.id, 'Completed')}
                        style={{
                          background: '#4CAF50',
                          color: 'white',
                          border: 'none',
                          padding: '5px 10px',
                          borderRadius: '3px',
                          cursor: 'pointer',
                          fontSize: '12px'
                        }}
                      >
                        Complete
                      </button>
                    )}
                    <button
                      style={{
                        background: '#2196F3',
                        color: 'white',
                        border: 'none',
                        padding: '5px 10px',
                        borderRadius: '3px',
                        cursor: 'pointer',
                        fontSize: '12px'
                      }}
                    >
                      View
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredRecharges.length === 0 && (
        <div style={{
          textAlign: 'center',
          padding: '50px 20px',
          color: '#666'
        }}>
          <h3>No recharges found</h3>
          <p>No recharges match your current filters</p>
        </div>
      )}

      <div style={{
        marginTop: '30px',
        padding: '20px',
        background: '#ffe6e6',
        borderRadius: '10px',
        textAlign: 'center'
      }}>
        <p style={{ margin: '0', color: '#333' }}>
          Showing {filteredRecharges.length} of {allRecharges.length} total recharges
        </p>
      </div>
    </div>
  );
}

export default AllRecharges;