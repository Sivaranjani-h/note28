import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Recharge() {
  const [selectedPlan] = useState(() => {
    const plan = localStorage.getItem("selectedPlan");
    return plan ? JSON.parse(plan) : null;
  });
  
  const [formData, setFormData] = useState(() => {
    const plan = localStorage.getItem("selectedPlan");
    if (plan) {
      const planData = JSON.parse(plan);
      return {
        mobile: "",
        operator: "",
        amount: planData.price,
        planId: planData.id
      };
    }
    return {
      mobile: "",
      operator: "",
      amount: "",
      planId: ""
    };
  });
  
  const navigate = useNavigate();

  const handleRecharge = () => {
    const rechargeData = {
      id: Date.now(),
      mobile: formData.mobile,
      operator: formData.operator,
      amount: formData.amount,
      plan: selectedPlan,
      date: new Date().toISOString().split('T')[0],
      status: "Completed"
    };

    const existingHistory = JSON.parse(localStorage.getItem("rechargeHistory") || "[]");
    existingHistory.unshift(rechargeData);
    localStorage.setItem("rechargeHistory", JSON.stringify(existingHistory));
    
    localStorage.removeItem("selectedPlan");
    alert("Recharge successful!");
    navigate("/history");
  };

  return (
    <div className="card">
      <h1 style={{ color: '#d32f2f', marginBottom: '10px' }}>
        Mobile Recharge
      </h1>
      <p style={{ color: '#e2dadaff', marginBottom: '30px' }}>
        Recharge your mobile instantly
      </p>

      {selectedPlan && (
        <div style={{
          background: '#ffe6e6',
          padding: '20px',
          borderRadius: '10px',
          marginBottom: '30px',
          maxWidth: '500px',
          margin: '0 auto 30px auto'
        }}>
          <h3 style={{ color: '#d32f2f', marginBottom: '10px' }}>
            Selected Plan
          </h3>
          <p style={{ margin: '5px 0', color: '#333' }}>
            <strong>₹{selectedPlan.price}</strong> - {selectedPlan.duration}
          </p>
          <p style={{ margin: '5px 0', color: '#020202ff', fontSize: '14px' }}>
            {selectedPlan.data} • {selectedPlan.calls} • {selectedPlan.sms}
          </p>
        </div>
      )}

      <div className="recharge-form">
        <div className="form-group" style={{ textAlign: 'center' }}>
          <label style={{ textAlign: 'center' ,color: '#fafafaff' }}>Mobile Number</label>
          <input 
            type="tel" 
            placeholder="Enter 10-digit mobile number"
            maxLength="10"
            value={formData.mobile}
            onChange={(e) => setFormData({...formData, mobile: e.target.value})}
          />
        </div>

        <div className="form-group" style={{ textAlign: 'center' }}>
          <label style={{ textAlign: 'center',color: '#fafafaff' }}>Operator</label>
          <select 
            value={formData.operator}
            onChange={(e) => setFormData({...formData, operator: e.target.value})}
          >
            <option value="">Select Operator</option>
            <option value="airtel">Airtel</option>
            <option value="jio">Jio</option>
            <option value="vi">Vi</option>
            <option value="bsnl">BSNL</option>
          </select>
        </div>

        <div className="form-group" style={{ textAlign: 'center' }}>
          <label style={{ textAlign: 'center' ,color: '#fafafaff'}}>Amount (₹)</label>
          <input 
            type="number" 
            placeholder="Enter amount"
            min="10"
            max="5000"
            value={formData.amount}
            onChange={(e) => setFormData({...formData, amount: e.target.value})}
          />
        </div>

        {!selectedPlan && (
          <div className="form-group" style={{ textAlign: 'center' }}>
            <label style={{ textAlign: 'center',color: '#fafafaff' }}>Select Plan (Optional)</label>
            <select>
              <option value="">Choose from popular plans</option>
              <option value="199">₹199 - 2GB/day, 28 days</option>
              <option value="399">₹399 - 1.5GB/day, 56 days</option>
              <option value="599">₹599 - 3GB/day, 84 days</option>
            </select>
          </div>
        )}

        <div style={{ marginTop: '30px', textAlign: 'center' }}>
          <button 
            className="primary-btn" 
            onClick={handleRecharge}
            disabled={!formData.mobile || !formData.operator || !formData.amount}
            style={{ 
              padding: '15px 40px',
              opacity: (!formData.mobile || !formData.operator || !formData.amount) ? 0.6 : 1
            }}
          >
            Proceed to Pay ₹{formData.amount}
          </button>
        </div>

        <div style={{ 
          marginTop: '30px', 
          padding: '15px', 
          background: '#f8f9fa', 
          borderRadius: '10px',
          textAlign: 'center'
        }}>
          <h4 style={{ color: '#d32f2f', margin: '0 0 10px 0' }}>
            Secure Payment
          </h4>
          <p style={{ fontSize: '14px', color: '#666', margin: 0 }}>
            Your payment is secured with 256-bit SSL encryption. We never store your card details.
          </p>
        </div>

        <div style={{ 
          marginTop: '20px', 
          textAlign: 'center'
        }}>
          <button 
            className="secondary-btn"
            onClick={() => navigate("/plans")}
            style={{ padding: '10px 20px' }}
          >
            Browse More Plans
          </button>
        </div>
      </div>
    </div>
  );
}

export default Recharge;