import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [isBusinessView, setIsBusinessView] = useState(false);

  return (
    <div style={{ backgroundColor: '#f4f6f8', minHeight: '100vh', fontFamily: 'Segoe UI, sans-serif' }}>
      {/* Navbar */}
      <nav style={{
  position: 'sticky',
  top: 0,
  zIndex: 1000,
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '1rem 2rem',
  backgroundColor: '#fff',
  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
}}>

        <img src="/logo.png" alt="Numeraxial Logo" style={{ height: '50px' }} />
        <div>
          <button
  onClick={() => setIsBusinessView(prev => !prev)}
  style={{
    marginRight: '1rem',
    padding: '0.5rem 1.2rem',
    fontWeight: 'bold',
    borderRadius: '6px',
    border: 'none',
    background: '#007BFF',
    color: '#fff',
    fontSize: '0.95rem',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 12px rgba(0, 123, 255, 0.4)',
  }}
  onMouseEnter={(e) => {
    e.target.style.transform = 'scale(1.08)';
    e.target.style.boxShadow = '0 6px 20px rgba(0, 123, 255, 0.6)';
  }}
  onMouseLeave={(e) => {
    e.target.style.transform = 'scale(1)';
    e.target.style.boxShadow = '0 4px 12px rgba(0, 123, 255, 0.4)';
  }}
>
  {isBusinessView ? 'Tech View' : 'Business View'}
</button>

          <Link to="/login" style={{ marginRight: '1rem', textDecoration: 'none', fontWeight: 'bold' }}>Login</Link>
          <Link to="/register" style={{ textDecoration: 'none', fontWeight: 'bold' }}>Register</Link>
        </div>
      </nav>

      {!isBusinessView ? (
        <div style={{ display: 'flex', height: '100vh', background: 'linear-gradient(to right, #787d80ff, #57676dff, #697275ff)', color: '#fff' }}>
    {/* Sidebar */}
    <div style={{ width: '240px', backgroundColor: '#0b1c2c', padding: '2rem 1rem', display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
      <h2 style={{ color: '#90caf9', fontSize: '1.4rem' }}>Fortune 500</h2>
      {['Dashboard', 'Portfolio', 'Financial Reports', 'Market Insights', 'Account Settings'].map((item, i) => (
        <div key={i} style={{ padding: '0.5rem 1rem', borderRadius: '6px', cursor: 'pointer',  }}>
          {item}
        </div>
      ))}
    </div>

    {/* Main Content */}
    <div style={{ flex: 1, padding: '2rem', overflowY: 'auto' }}>
      <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Stock Price Tracking</h2>

      {/* Stats */}
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        {[
          { label: 'S&P 500', value: '4,567.89', change: '+1.23%', color: '#4caf50' },
          { label: 'NASDAQ', value: '14,234.56', change: '-0.45%', color: '#f44336' },
          { label: 'DOW JONES', value: '35,678.12', change: '+0.78%', color: '#4caf50' },
          { label: 'Portfolio Value', value: '$2.4M', change: '+2.15%', color: '#4caf50' },
        ].map((stat, i) => (
          <div key={i} style={{ backgroundColor: '#1e2a38', padding: '1rem', borderRadius: '8px', flex: '1 1 200px', minWidth: '200px' }}>
            <h4 style={{ margin: 0 }}>{stat.label}</h4>
            <p style={{ fontSize: '1.4rem', fontWeight: 'bold', margin: '0.5rem 0' }}>{stat.value}</p>
            <p style={{ color: stat.color }}>{stat.change}</p>
          </div>
        ))}
      </div>

      {/* Search + Filters */}
      <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <input type="text" placeholder="Search stocks..." style={{ padding: '0.6rem 1rem', borderRadius: '6px', border: 'none', width: '100%', maxWidth: '300px' }} />
        <select style={{ padding: '0.6rem 1rem', borderRadius: '6px', border: 'none' }}>
          <option>All Sectors</option>
        </select>
        <select style={{ padding: '0.6rem 1rem', borderRadius: '6px', border: 'none' }}>
          <option>Market Cap</option>
        </select>
      </div>

      {/* Chart */}
      <div style={{ backgroundColor: '#1e2a38', borderRadius: '12px', padding: '1rem', marginTop: '2rem' }}>
        <h3 style={{ marginBottom: '1rem' }}>AAPL - Apple Inc.</h3>
        <div style={{ height: '250px', borderLeft: '2px solid #ccc', borderBottom: '2px solid #ccc', padding: '1rem', position: 'relative' }}>
          <svg viewBox="0 0 500 100" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
            <polyline
              fill="none"
              stroke="#90caf9"
              strokeWidth="3"
              points="0,80 50,75 100,60 150,50 200,55 250,60 300,50 350,65 400,70 450,72 500,70"
            />
          </svg>
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', marginTop: '1rem' }}>
          {['1D', '1W', '1M', '1Y'].map((label, idx) => (
            <button key={idx} style={{ padding: '0.5rem 1rem', backgroundColor: '#2a3c50', border: 'none', borderRadius: '4px', color: '#fff', cursor: 'pointer' }}>{label}</button>
          ))}
        </div>
      </div>
    </div>
  </div>
      ) : (
        // BUSINESS VIEW
        <div>
          <div style={{ position: 'relative', width: '100%', maxHeight: '500px', overflow: 'hidden' }}>
  <img
    src="/Numeraxialbackimg.png"
    alt="Banner"
    style={{ width: '100%', height: 'auto', objectFit: 'cover' }}
  />
  <div
    style={{
      position: 'absolute',
      top: '40%',
      left: '5%',
      transform: 'translateY(-50%)',
      color: '#002F6C', // dark blue
      maxWidth: '600px'
    }}
  >
    <h1 style={{ fontSize: '3.2rem', fontWeight: 'extrabold', marginBottom: '0' }}>
      Welcome to Numeraxial!
    </h1>
    <p style={{ fontSize: '1.2rem', fontWeight: 'bold', lineHeight: 1.6, marginBottom: '1.5rem' }}>
      We are democratizing investing through intelligent automation,<br />
      behavioral modeling, and personalized financial tooling.
    </p>
   <button
  onClick={() => {
    const qpm = document.getElementById("qpm-section");
    if (qpm) qpm.scrollIntoView({ behavior: "smooth" });
  }}
  style={{
    padding: '0.75rem 1.5rem',
    backgroundColor: '#007BFF',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    fontSize: '1rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 14px rgba(0, 123, 255, 0.4)',
  }}
  onMouseEnter={(e) => {
    e.target.style.transform = 'scale(1.08)';
    e.target.style.boxShadow = '0 6px 20px rgba(0, 123, 255, 0.6)';
  }}
  onMouseLeave={(e) => {
    e.target.style.transform = 'scale(1)';
    e.target.style.boxShadow = '0 4px 14px rgba(0, 123, 255, 0.4)';
  }}
>
  Learn More
</button>


  </div>
</div>


<div
  style={{
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '4rem 2rem',
    background: 'linear-gradient(to right, #e8f0fc, #f4f6f8)',
    flexWrap: 'wrap'
  }}
>
 
  <div style={{ flex: '1 1 45%', textAlign: 'center' }}>
    <img
      src="/Numeraxialbackimg2.jpg"
      alt="Team Illustration"
      style={{
        width: '100%',
        maxWidth: '600px',
        height: '500px',
        borderRadius: '16px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
        transition: 'transform 0.4s ease, box-shadow 0.4s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'scale(1.05)';
        e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.2)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1)';
        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
      }}
    />
  </div>

 
  <div style={{ flex: '1 1 50%', color: '#002F6C', paddingLeft: '2rem' }}>
    <h2 style={{ fontSize: '2.2rem', fontWeight: 'bold', marginBottom: '1.2rem' }}>
      Who We Are?
    </h2>
    <p style={{ fontSize: '1.15rem', lineHeight: 1.8 }}>
      We provide Precision-Driven Portfolio Intelligence for Institutional and Retail Investors.
      <br /><br />
      At Numeraxial, we develop powerful quantitative portfolio models and investment strategies
      designed to help investors make smarter, data-backed decisions and exceed the broad market.
      <br /><br />
      Whether you're an institutional investor seeking advanced systematic strategies, a retail investor
      building toward long-term goals, or a university exploring research partnerships.
      <br /><br />
      <strong>
        Numeraxial is your investment analytics innovation partner in modern investment science.
      </strong>
    </p>
  </div>
</div>

<div id="qpm-section"
  style={{
    background: 'linear-gradient(to right, #eef2f3, #dbe9f4)',
    padding: '4rem 2rem',
    marginTop: '0',
    color: '#002F6C',
  }}
>
  <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
    <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '2rem', textAlign: 'center' }}>
      Quantitative Portfolio Models (QPM)
    </h2>


    <div style={{ marginBottom: '3rem' }}>
      <h3 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1rem' }}>
        For Institutional Investors
      </h3>
      <p style={{ fontSize: '1.1rem', lineHeight: 1.8 }}>
        Our flagship QPM suite offers professionally tested, algorithmic-driven portfolio strategies to
        support institutional decision-making and optimize performance across diverse market conditions.
      </p>
      <ul style={{ paddingLeft: '1.5rem', marginTop: '1rem', lineHeight: 1.8 }}>
        <li><strong>Buy & Hold Model</strong> – Long-term compounding through diversified stability</li>
        <li><strong>Trending Model</strong> – Momentum-based strategy optimized for trend persistence</li>
        <li><strong>Mean-Reversion Model</strong> – Captures price anomalies with statistical edge</li>
      </ul>
      <p style={{ marginTop: '1.5rem', fontSize: '1.05rem' }}>
        Looking to enhance your investment modeling framework or launch new systematic strategies?
      </p>
      <button
        style={{
          marginTop: '1rem',
          padding: '0.7rem 1.5rem',
          backgroundColor: '#0056b3',
          color: '#fff',
          fontWeight: 'bold',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          transition: 'all 0.3s ease'
        }}
        onMouseEnter={(e) => (e.target.style.transform = 'scale(1.05)')}
        onMouseLeave={(e) => (e.target.style.transform = 'scale(1)')}
      >
        Partner with Numeraxial QPM →
      </button>
    </div>

   
    <div>
      <h3 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1rem' }}>
        Retail Portfolio Models (RPM)
      </h3>
      <p style={{ fontSize: '1.1rem', lineHeight: 1.8 }}>
        We offer ready-to-deploy model portfolios to help individuals invest with clarity and confidence.
        Designed to meet a range of financial goals and risk tolerances:
      </p>
      <ul style={{ paddingLeft: '1.5rem', marginTop: '1rem', lineHeight: 1.8 }}>
        <li><strong>Conservative Model</strong></li>
        <li><strong>Standard Growth Model</strong></li>
        <li><strong>Aggressive Growth Model</strong></li>
        <li><strong>Ultra-Aggressive Model</strong></li>
      </ul>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '1.5rem',
        marginTop: '2rem'
      }}>
        {[
          {
            name: "Conservative",
            risk: "Low",
            use: "First-time investors, retirees",
            example: "70% Bonds / 25% Dividend Stocks / 5% Cash"
          },
          {
            name: "Standard",
            risk: "Moderate",
            use: "Long-term savers",
            example: "60% US Equities / 30% Bonds / 10% Alternatives"
          },
          {
            name: "Aggressive",
            risk: "High",
            use: "Young professionals",
            example: "80% Global Equities / 15% Sector ETFs / 5% Crypto"
          },
          {
            name: "Ultra-Aggressive",
            risk: "Very High",
            use: "Experienced traders",
            example: "90% Tech Stocks / 10% Speculative Positions"
          }
        ].map((model, idx) => (
          <div key={idx} style={{
            backgroundColor: '#fff',
            borderRadius: '10px',
            padding: '1.5rem',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)'
          }}>
            <h4 style={{ fontSize: '1.3rem', fontWeight: 'bold', color: '#003366' }}>{model.name} Model</h4>
            <p><strong>Risk Level:</strong> {model.risk}</p>
            <p><strong>Best For:</strong> {model.use}</p>
            <p><strong>Portfolio Example:</strong> {model.example}</p>
          </div>
        ))}
      </div>

      <p style={{ marginTop: '2rem', fontSize: '1.1rem' }}>
        Ask yourself: <em>"Do I prefer steady, reliable growth — even if it’s slower?"</em> or
        <em> "Am I comfortable with more risk if it means faster growth?"</em>
      </p>

      <button
        style={{
          marginTop: '1.5rem',
          padding: '0.75rem 1.5rem',
          backgroundColor: '#28a745',
          color: '#fff',
          border: 'none',
          borderRadius: '6px',
          fontWeight: 'bold',
          cursor: 'pointer',
          transition: 'all 0.3s ease'
        }}
        onMouseEnter={(e) => (e.target.style.transform = 'scale(1.05)')}
        onMouseLeave={(e) => (e.target.style.transform = 'scale(1)')}
      >
        Explore Numeraxial RPM →
      </button>
    </div>
  </div>
</div>

{/* SECTION 1: Customer Testimonies */}
<div style={{
  background: "linear-gradient(135deg, #e8f0ff, #f6f9ff)",
  padding: "4rem 2rem",
  textAlign: "center"
}}>
  <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '2rem' }}>
    Testimonies of Our Customers
  </h2>
  <div style={{
    display: 'flex',
    justifyContent: 'center',
    gap: '2rem',
    flexWrap: 'wrap',
  }}>
    {[{
        name: "Julia",
        text: "I chose the Conservative Model to build a home down payment. My portfolio has steady 7–10% returns — perfect for long-term peace of mind.",
        img: "/customerimg1.jpg"
      },
      {
        name: "Chris",
        text: "The Ultra-Aggressive Model suits my risk appetite. Some weeks are wild, but the growth is worth it!",
        img: "/customerimg2.jpg"
      }
    ].map((user, i) => (
      <div key={i}
           style={{
             background: '#fff',
             padding: '1.5rem',
             borderRadius: '12px',
             width: '300px',
             boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
             transition: 'transform 0.3s ease',
             textAlign: 'left'
           }}
           onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-8px)'}
           onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
      >
        <img src={user.img}
             alt={user.name}
             style={{
               width: '100%',
               height: '200px',
               objectFit: 'cover',
               borderRadius: '12px'
             }}
        />
        <h4 style={{ marginTop: '1rem', fontWeight: 'bold' }}>{user.name}</h4>
        <p style={{ marginTop: '0.5rem', fontSize: '1rem', lineHeight: 1.6 }}>{user.text}</p>
      </div>
    ))}
  </div>
  <button style={{
    marginTop: '3rem',
    padding: '0.75rem 2rem',
    backgroundColor: '#007BFF',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    fontSize: '1rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 14px rgba(0,123,255,0.4)'
  }}
    onMouseEnter={e => {
      e.currentTarget.style.transform = 'scale(1.08)';
      e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,123,255,0.6)';
    }}
    onMouseLeave={e => {
      e.currentTarget.style.transform = 'scale(1)';
      e.currentTarget.style.boxShadow = '0 4px 14px rgba(0,123,255,0.4)';
    }}
  >
    Explore Your Portfolio Style Now →
  </button>
</div>


<div
  style={{
    background: "linear-gradient(to bottom right, #d1d0deff, #e9efff)",
    padding: "5rem 2rem",
    textAlign: "center",
    overflow: "hidden"
  }}
>
  <div
    style={{
      maxWidth: "1000px",
      margin: "0 auto",
      animation: "fadeIn 1s ease-in-out"
    }}
  >
    <h2
      style={{
        fontSize: "2.8rem",
        fontWeight: "800",
        marginBottom: "1.5rem",
        color: "#002F6C"
      }}
    >
      Academic Partnerships & Research Innovation
    </h2>

    <p
      style={{
        fontSize: "1.2rem",
        color: "#333",
        marginBottom: "2rem",
        lineHeight: 1.8
      }}
    >
      Our Quantitative Research Division collaborates with top U.S. institutions in finance,
      economics, and data science:
    </p>

    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "1rem",
        textAlign: "left",
        animation: "slideInUp 1s ease-in-out"
      }}
    >
      {[
        "University of Chicago",
        "Columbia University",
        "New York University",
        "Carnegie Mellon University",
        "UC Berkeley",
        "And more..."
      ].map((school, idx) => (
        <div
          key={idx}
          style={{
            background: "#fff",
            borderRadius: "10px",
            padding: "1rem 1.2rem",
            boxShadow: "0 4px 14px rgba(0,0,0,0.08)",
            transition: "all 0.3s ease"
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          🎓 <strong>{school}</strong>
        </div>
      ))}
    </div>

    <p style={{ marginTop: "2.5rem", fontSize: "1.1rem", color: "#333" }}>
      Interested in research, practicum, or joint innovation programs?
    </p>

    <button
      style={{
        marginTop: "1rem",
        padding: "0.8rem 2rem",
        background: "linear-gradient(to right, #0056b3, #007bff)",
        color: "#fff",
        border: "none",
        borderRadius: "6px",
        fontSize: "1rem",
        fontWeight: "bold",
        cursor: "pointer",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        boxShadow: "0 4px 14px rgba(0, 86, 179, 0.3)"
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.08)";
        e.currentTarget.style.boxShadow = "0 6px 20px rgba(0, 86, 179, 0.4)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.boxShadow = "0 4px 14px rgba(0, 86, 179, 0.3)";
      }}
    >
      Contact Our QRD Team →
    </button>

    <div style={{ marginTop: "4rem", animation: "fadeIn 1.5s ease-in-out" }}>
      <h3
        style={{
          fontSize: "2.1rem",
          fontWeight: "bold",
          marginBottom: "1.2rem",
          color: "#002F6C"
        }}
      >
        Coming Soon: Numeraxial Investment Platform
      </h3>

      <p
        style={{
          fontSize: "1.15rem",
          lineHeight: 1.8,
          color: "#333",
          maxWidth: "800px",
          margin: "0 auto"
        }}
      >
        Our AI-powered platform will bring institutional-grade models to all investors.
        Sign up for exclusive early access and product updates.
      </p>

      <button
        style={{
          marginTop: "2rem",
          padding: "0.75rem 2rem",
          background: "linear-gradient(to right, #ffa500, #ff6f00)",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          fontSize: "1rem",
          fontWeight: "bold",
          cursor: "pointer",
          transition: "transform 0.3s ease, box-shadow 0.3s ease",
          boxShadow: "0 4px 14px rgba(255,111,0,0.3)"
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.08)";
          e.currentTarget.style.boxShadow = "0 6px 20px rgba(255,111,0,0.5)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.boxShadow = "0 4px 14px rgba(255,111,0,0.3)";
        }}
      >
        Join Early Access →
      </button>
    </div>
  </div>

  <style>
    {`
      @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
      }

      @keyframes slideInUp {
        from { opacity: 0; transform: translateY(40px); }
        to { opacity: 1; transform: translateY(0); }
      }
    `}
  </style>
</div>
         
           
          </div>
      )}
    </div>
  );
};

export default Home;
