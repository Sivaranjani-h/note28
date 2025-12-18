import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=400&fit=crop",
      title: "Instant Mobile Recharge",
      subtitle: "Recharge in seconds with secure payments"
    },
    {
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=400&fit=crop",
      title: "All Network Operators",
      subtitle: "Support for Airtel, Jio, Vi, BSNL & more"
    },
    {
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=400&fit=crop",
      title: "Best Recharge Plans",
      subtitle: "Choose from hundreds of affordable plans"
    },
    {
      image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=400&fit=crop",
      title: "24/7 Customer Support",
      subtitle: "Get help anytime, anywhere"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="card">
      <h1 style={{ 
        color: '#d32f2f', 
        fontSize: '48px', 
        marginBottom: '10px'
      }}>
        SmartTopUp
      </h1>
      
      <p style={{ 
        fontSize: '20px', 
        color: '#f8f8f8ff', 
        marginBottom: '40px'
      }}>
        Top Up in a Tap, Anytime, Anywhere!
      </p>

      {/* Slideshow */}
      <div style={{
        position: 'relative',
        width: '100%',
        maxWidth: '800px',
        height: '400px',
        margin: '0 auto 40px auto',
        borderRadius: '15px',
        overflow: 'hidden',
        boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
      }}>
        {slides.map((slide, index) => (
          <div
            key={index}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              opacity: index === currentSlide ? 1 : 0,
              transition: 'opacity 1s ease-in-out',
              backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${slide.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              color: 'white',
              textAlign: 'center'
            }}
          >
            <h2 style={{ fontSize: '36px', marginBottom: '15px', fontWeight: 'bold' }}>
              {slide.title}
            </h2>
            <p style={{ fontSize: '18px', maxWidth: '600px' }}>
              {slide.subtitle}
            </p>
          </div>
        ))}
        
        {/* Slide indicators */}
        <div style={{
          position: 'absolute',
          bottom: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: '10px'
        }}>
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                border: 'none',
                background: index === currentSlide ? '#d32f2f' : 'rgba(255,255,255,0.5)',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
            />
          ))}
        </div>
      </div>

      <div className="features" style={{ 
        display: 'flex', 
        justifyContent: 'center',
        gap: '30px',
        margin: '50px 0'
      }}>
        <div className="feature-box" style={{ 
          flex: '1',
          minWidth: '250px',
          maxWidth: '300px'
        }}>
          <h3>Instant Recharge</h3>
          <p>Recharge your mobile in under 10 seconds</p>
        </div>
        
        <div className="feature-box" style={{ 
          flex: '1',
          minWidth: '250px',
          maxWidth: '300px'
        }}>
          <h3>Best Prices</h3>
          <p>Get the best plans at lowest prices</p>
        </div>
        
        <div className="feature-box" style={{ 
          flex: '1',
          minWidth: '250px',
          maxWidth: '300px'
        }}>
          <h3>100% Secure</h3>
          <p>Bank-grade security for all transactions</p>
        </div>
      </div>

      <div style={{ marginTop: '50px' }}>
        <button 
          className="primary-btn" 
          onClick={() => navigate("/plans")}
          style={{ 
            padding: '18px 50px', 
            fontSize: '20px',
            fontWeight: 'bold'
          }}
        >
          Get Started
        </button>
        
        <p style={{ 
          marginTop: '20px', 
          color: '#fffcfcff',
          fontSize: '16px'
        }}>
          <strong style={{ color: '#d32f2f', fontSize: '24px' }}>1,50,000+</strong> happy customers trust us
        </p>
      </div>

      <div style={{ 
        marginTop: '60px', 
        padding: '30px', 
        background: '#f8f9fa', 
        borderRadius: '15px',
        width: '100%'
      }}>
        <h3 style={{ 
          color: '#d32f2f', 
          marginBottom: '30px'
        }}>
          Why Choose Us?
        </h3>
        
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center',
          gap: '40px',
          flexWrap: 'wrap',
          padding: '10px 0'
        }}>
          <div style={{ 
            textAlign: 'center', 
            minWidth: '220px',
            flex: '1',
            padding: '20px',
            background: 'white',
            borderRadius: '10px',
            boxShadow: '0 5px 15px rgba(0,0,0,0.05)'
          }}>
            <div style={{ 
              fontSize: '20px', 
              fontWeight: 'bold',
              color: '#d32f2f',
              marginBottom: '10px'
            }}>
              24/7 Support
            </div>
            <div style={{ fontSize: '15px', color: '#666', lineHeight: '1.5' }}>
              Round the clock customer service available
            </div>
          </div>
          
          <div style={{ 
            textAlign: 'center', 
            minWidth: '220px',
            flex: '1',
            padding: '20px',
            background: 'white',
            borderRadius: '10px',
            boxShadow: '0 5px 15px rgba(0,0,0,0.05)'
          }}>
            <div style={{ 
              fontSize: '20px', 
              fontWeight: 'bold',
              color: '#d32f2f',
              marginBottom: '10px'
            }}>
              All Operators
            </div>
            <div style={{ fontSize: '15px', color: '#666', lineHeight: '1.5' }}>
              Support for all telecom providers in India
            </div>
          </div>
          
          <div style={{ 
            textAlign: 'center', 
            minWidth: '220px',
            flex: '1',
            padding: '20px',
            background: 'white',
            borderRadius: '10px',
            boxShadow: '0 5px 15px rgba(0,0,0,0.05)'
          }}>
            <div style={{ 
              fontSize: '20px', 
              fontWeight: 'bold',
              color: '#d32f2f',
              marginBottom: '10px'
            }}>
              Multiple Payments
            </div>
            <div style={{ fontSize: '15px', color: '#666', lineHeight: '1.5' }}>
              UPI, Cards, Net Banking, Wallets & more
            </div>
          </div>
        </div>
      </div>

      <div style={{ 
        marginTop: '40px', 
        padding: '25px', 
        background: 'linear-gradient(135deg, #d32f2f, #8b0000)', 
        borderRadius: '15px',
        color: 'white',
        width: '100%'
      }}>
        <h4 style={{ marginBottom: '15px' }}>Ready to recharge?</h4>
        <p style={{ marginBottom: '20px', opacity: '0.9' }}>
          Join thousands of satisfied customers today
        </p>
        <button 
          onClick={() => navigate("/signup")}
          style={{
            background: 'white',
            color: '#d32f2f',
            border: 'none',
            padding: '12px 30px',
            borderRadius: '25px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: 'all 0.3s'
          }}
        >
          Create Free Account
        </button>
      </div>
    </div>
  );
}