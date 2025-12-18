import { useState } from "react";

function ManagePlans() {
  const [plans, setPlans] = useState(() => {
    const defaultPlans = [
      {
        id: 1,
        price: "199",
        duration: "28 Days",
        data: "2 GB/day",
        calls: "Unlimited",
        sms: "100 SMS/day",
        description: "Popular for students",
        popular: true
      },
      {
        id: 2,
        price: "399",
        duration: "56 Days",
        data: "1.5 GB/day",
        calls: "Unlimited",
        sms: "100 SMS/day",
        description: "Best value for money",
        popular: false
      },
      {
        id: 3,
        price: "599",
        duration: "84 Days",
        data: "3 GB/day",
        calls: "Unlimited",
        sms: "100 SMS/day",
        description: "Heavy users special",
        popular: false
      },
      {
        id: 4,
        price: "149",
        duration: "24 Days",
        data: "1 GB/day",
        calls: "Unlimited",
        sms: "50 SMS/day",
        description: "Basic plan",
        popular: false
      },
      {
        id: 5,
        price: "299",
        duration: "30 Days",
        data: "3 GB/day",
        calls: "Unlimited",
        sms: "100 SMS/day",
        description: "Monthly pack",
        popular: true
      },
      {
        id: 6,
        price: "999",
        duration: "90 Days",
        data: "4 GB/day",
        calls: "Unlimited",
        sms: "Unlimited",
        description: "Family pack",
        popular: false
      }
    ];

    const savedPlans = JSON.parse(localStorage.getItem("adminPlans") || "[]");
    if (savedPlans.length === 0) {
      localStorage.setItem("adminPlans", JSON.stringify(defaultPlans));
      return defaultPlans;
    }
    return savedPlans;
  });
  
  const [showForm, setShowForm] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null);
  const [formData, setFormData] = useState({
    price: "",
    duration: "",
    data: "",
    calls: "",
    sms: "",
    description: "",
    popular: false
  });

  const resetForm = () => {
    setFormData({
      price: "",
      duration: "",
      data: "",
      calls: "",
      sms: "",
      description: "",
      popular: false
    });
    setEditingPlan(null);
    setShowForm(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingPlan) {
      const updatedPlans = plans.map(plan => 
        plan.id === editingPlan.id 
          ? { ...formData, id: editingPlan.id }
          : plan
      );
      setPlans(updatedPlans);
      localStorage.setItem("adminPlans", JSON.stringify(updatedPlans));
    } else {
      const newPlan = {
        ...formData,
        id: Date.now()
      };
      const updatedPlans = [...plans, newPlan];
      setPlans(updatedPlans);
      localStorage.setItem("adminPlans", JSON.stringify(updatedPlans));
    }
    
    resetForm();
  };

  const handleEdit = (plan) => {
    setFormData(plan);
    setEditingPlan(plan);
    setShowForm(true);
  };

  const handleDelete = (planId) => {
    if (window.confirm("Are you sure you want to delete this plan?")) {
      const updatedPlans = plans.filter(plan => plan.id !== planId);
      setPlans(updatedPlans);
      localStorage.setItem("adminPlans", JSON.stringify(updatedPlans));
    }
  };

  return (
    <div className="card">
      <h1 style={{ color: '#d32f2f', marginBottom: '10px' }}>
        Manage Plans
      </h1>
      
      <p style={{ color: '#666', marginBottom: '30px' }}>
        Create, edit, and manage recharge plans
      </p>

      <div style={{ marginBottom: '30px' }}>
        <button 
          className="primary-btn"
          onClick={() => setShowForm(!showForm)}
          style={{ padding: '12px 25px' }}
        >
          {showForm ? 'Cancel' : 'Add New Plan'}
        </button>
      </div>

      {showForm && (
        <div style={{
          background: '#f8f9fa',
          padding: '25px',
          borderRadius: '15px',
          marginBottom: '30px'
        }}>
          <h3 style={{ color: '#d32f2f', marginBottom: '20px' }}>
            {editingPlan ? 'Edit Plan' : 'Add New Plan'}
          </h3>
          
          <form onSubmit={handleSubmit}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '20px',
              marginBottom: '20px'
            }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                  Price (₹)
                </label>
                <input
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({...formData, price: e.target.value})}
                  required
                  style={{ width: '100%' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                  Duration
                </label>
                <input
                  type="text"
                  value={formData.duration}
                  onChange={(e) => setFormData({...formData, duration: e.target.value})}
                  placeholder="e.g., 28 Days"
                  required
                  style={{ width: '100%' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                  Data
                </label>
                <input
                  type="text"
                  value={formData.data}
                  onChange={(e) => setFormData({...formData, data: e.target.value})}
                  placeholder="e.g., 2 GB/day"
                  required
                  style={{ width: '100%' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                  Calls
                </label>
                <input
                  type="text"
                  value={formData.calls}
                  onChange={(e) => setFormData({...formData, calls: e.target.value})}
                  placeholder="e.g., Unlimited"
                  required
                  style={{ width: '100%' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                  SMS
                </label>
                <input
                  type="text"
                  value={formData.sms}
                  onChange={(e) => setFormData({...formData, sms: e.target.value})}
                  placeholder="e.g., 100 SMS/day"
                  required
                  style={{ width: '100%' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                  Description
                </label>
                <input
                  type="text"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder="e.g., Popular for students"
                  required
                  style={{ width: '100%' }}
                />
              </div>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <input
                  type="checkbox"
                  checked={formData.popular}
                  onChange={(e) => setFormData({...formData, popular: e.target.checked})}
                />
                <span style={{ fontWeight: 'bold' }}>Mark as Popular Plan</span>
              </label>
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="submit" className="primary-btn">
                {editingPlan ? 'Update Plan' : 'Create Plan'}
              </button>
              <button type="button" className="secondary-btn" onClick={resetForm}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '20px'
      }}>
        {plans.map((plan) => (
          <div 
            key={plan.id}
            style={{
              background: plan.popular ? '#ffe6e6' : 'white',
              border: plan.popular ? '2px solid #d32f2f' : '1px solid #ddd',
              borderRadius: '15px',
              padding: '20px',
              position: 'relative'
            }}
          >
            {plan.popular && (
              <div style={{
                position: 'absolute',
                top: '10px',
                right: '10px',
                background: '#d32f2f',
                color: 'white',
                padding: '5px 10px',
                borderRadius: '5px',
                fontSize: '12px',
                fontWeight: 'bold'
              }}>
                POPULAR
              </div>
            )}

            <div style={{
              fontSize: '28px',
              fontWeight: 'bold',
              color: '#d32f2f',
              marginBottom: '10px'
            }}>
              ₹{plan.price}
            </div>

            <div style={{
              fontSize: '18px',
              fontWeight: 'bold',
              marginBottom: '15px'
            }}>
              {plan.duration}
            </div>

            <div style={{ marginBottom: '15px', color: '#666' }}>
              {plan.description}
            </div>

            <div style={{ marginBottom: '20px', fontSize: '14px' }}>
              <div style={{ margin: '5px 0' }}><strong>Data:</strong> {plan.data}</div>
              <div style={{ margin: '5px 0' }}><strong>Calls:</strong> {plan.calls}</div>
              <div style={{ margin: '5px 0' }}><strong>SMS:</strong> {plan.sms}</div>
            </div>

            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
              <button 
                className="edit-btn"
                onClick={() => handleEdit(plan)}
              >
                Edit
              </button>
              <button 
                className="delete-btn"
                onClick={() => handleDelete(plan.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {plans.length === 0 && (
        <div style={{
          textAlign: 'center',
          padding: '50px 20px',
          color: '#666'
        }}>
          <h3>No plans available</h3>
          <p>Create your first recharge plan to get started</p>
        </div>
      )}
    </div>
  );
}

export default ManagePlans;