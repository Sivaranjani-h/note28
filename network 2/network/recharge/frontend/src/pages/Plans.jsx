import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Plans() {
  const navigate = useNavigate();
  
  const [plans] = useState(() => {
    return JSON.parse(localStorage.getItem("adminPlans") || "[]");
  });

  const handleRecharge = (plan) => {
    localStorage.setItem("selectedPlan", JSON.stringify(plan));
    navigate("/recharge");
  };

  return (
    <div className="card">
      <h1 style={{ color: '#d32f2f', fontSize: '36px', marginBottom: '10px' }}>
        Recharge Plans
      </h1>
      
      <p style={{ color: '#f8f2f2ff', marginBottom: '40px', fontSize: '18px' }}>
        Choose from our wide range of affordable recharge plans
      </p>

      <div className="plans-container">
        {plans.map((plan) => (
          <div 
            key={plan.id} 
            className={`plan-card ${plan.popular ? 'popular' : ''}`}
          >
            {plan.popular && (
              <div style={{
                background: '#d32f2f',
                color: 'white',
                padding: '5px 10px',
                borderRadius: '5px',
                fontSize: '12px',
                fontWeight: 'bold',
                position: 'absolute',
                top: '10px',
                left: '10px'
              }}>
                POPULAR
              </div>
            )}
            
            <div className="plan-price">
              ₹{plan.price} <span>/month</span>
            </div>
            
            <div className="plan-duration">
              {plan.duration}
            </div>
            
            <p style={{ color: '#777', margin: '10px 0 20px 0', fontStyle: 'italic' }}>
              {plan.description}
            </p>
            
            <ul className="plan-features">
              <li><strong>Data:</strong> {plan.data}</li>
              <li><strong>Calls:</strong> {plan.calls}</li>
              <li><strong>SMS:</strong> {plan.sms}</li>
              <li><strong>Validity:</strong> {plan.duration}</li>
            </ul>
            
            <button 
              className="primary-btn" 
              onClick={() => handleRecharge(plan)}
              style={{ marginTop: '20px', padding: '12px 30px' }}
            >
              Recharge Now
            </button>
          </div>
        ))}
      </div>

      <div style={{ 
        marginTop: '50px', 
        padding: '25px', 
        background: '#ffe6e6', 
        borderRadius: '15px',
        maxWidth: '800px',
        margin: '40px auto 0 auto'
      }}>
        <h3 style={{ color: '#d32f2f', marginBottom: '20px' }}>
          Tips for choosing the right plan:
        </h3>
        
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center',
          gap: '30px',
          flexWrap: 'wrap'
        }}>
          <div style={{ minWidth: '180px', padding: '15px' }}>
            <div style={{ 
              fontSize: '18px', 
              fontWeight: 'bold',
              color: '#d32f2f',
              marginBottom: '10px'
            }}>
              Check your usage pattern
            </div>
            <div style={{ fontSize: '14px', color: '#666' }}>
              Review your daily data and call usage
            </div>
          </div>
          
          <div style={{ minWidth: '180px', padding: '15px' }}>
            <div style={{ 
              fontSize: '18px', 
              fontWeight: 'bold',
              color: '#d32f2f',
              marginBottom: '10px'
            }}>
              Compare price per day
            </div>
            <div style={{ fontSize: '14px', color: '#666' }}>
              Divide plan cost by validity days
            </div>
          </div>
          
          <div style={{ minWidth: '180px', padding: '15px' }}>
            <div style={{ 
              fontSize: '18px', 
              fontWeight: 'bold',
              color: '#d32f2f',
              marginBottom: '10px'
            }}>
              Consider data rollover
            </div>
            <div style={{ fontSize: '14px', color: '#666' }}>
              Check if unused data carries over
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Plans;