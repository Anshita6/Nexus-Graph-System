import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!input.trim()) return alert("Please enter data strings (e.g., A->B)");
    setLoading(true);
    try {
      const dataArray = input.split(',').map(s => s.trim()).filter(s => s !== "");
      // Note: Swap this URL with your Render URL after hosting
      const res = await axios.post('http://localhost:5000/bfhl', { data: dataArray });
      setResponse(res.data);
    } catch (err) {
      alert("System Error: API Connection Failed. Ensure backend is running.");
    }
    setLoading(false);
  };

  return (
    <div style={{ 
      padding: '60px 20px', 
      fontFamily: "'Inter', system-ui, sans-serif", 
      backgroundColor: '#0a0a0c', 
      minHeight: '100vh', 
      color: '#e2e8f0',
      backgroundImage: 'radial-gradient(circle at 50% 50%, #1e1b4b 0%, #0a0a0c 100%)'
    }}>
      <div style={{ 
        maxWidth: '900px', 
        margin: '0 auto', 
        backgroundColor: 'rgba(30, 41, 59, 0.7)', 
        padding: '50px', 
        borderRadius: '32px', 
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
      }}>
        
        <header style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{ display: 'inline-block', padding: '8px 16px', backgroundColor: 'rgba(56, 189, 248, 0.1)', borderRadius: '20px', color: '#38bdf8', fontSize: '12px', fontWeight: 'bold', letterSpacing: '1px', marginBottom: '16px' }}>
            FULL-STACK CHALLENGE 2026
          </div>
          <h1 style={{ margin: '0', fontSize: '42px', fontWeight: '800', letterSpacing: '-1px' }}>
            Nexus <span style={{ color: '#38bdf8' }}>Graph</span> Analyzer
          </h1>
          <div style={{ marginTop: '15px', color: '#94a3b8', fontSize: '14px' }}>
            <span style={{ color: '#fff', fontWeight: '600' }}>Anshita Tripathi</span> • RA2311003040078 • at6699@srmist.edu.in
          </div>
        </header>

        <div style={{ marginBottom: '25px' }}>
          <textarea 
            rows="4" 
            style={{ 
              width: '100%', padding: '20px', borderRadius: '16px', border: '1px solid #334155', 
              backgroundColor: '#0f172a', color: '#fff', fontSize: '16px', outline: 'none',
              boxSizing: 'border-box', focus: { border: '1px solid #38bdf8' }
            }} 
            placeholder='Enter node pairs, e.g., A->B, B->C, X->Y'
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>

        <button 
          onClick={handleSubmit} 
          disabled={loading}
          style={{ 
            width: '100%', padding: '18px', backgroundColor: '#38bdf8', color: '#000', 
            border: 'none', borderRadius: '16px', cursor: 'pointer', fontSize: '18px', 
            fontWeight: '700', transition: 'all 0.2s ease',
            opacity: loading ? 0.7 : 1
          }}
        >
          {loading ? 'PROCESSING ARCHITECTURE...' : 'RUN HIERARCHY ANALYSIS'}
        </button>

        {response && (
          <div style={{ marginTop: '40px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
              <h3 style={{ color: '#38bdf8', fontSize: '16px', textTransform: 'uppercase', letterSpacing: '1px' }}>Analysis Payload</h3>
              <span style={{ fontSize: '12px', color: '#4ade80' }}>● Connection Stable</span>
            </div>
            <div style={{ 
              backgroundColor: '#000', color: '#4ade80', padding: '30px', borderRadius: '16px', 
              border: '1px solid #1e293b', overflowX: 'auto', boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.5)' 
            }}>
              <pre style={{ margin: 0, fontSize: '14px', lineHeight: '1.6', fontFamily: "'Fira Code', monospace" }}>
                {JSON.stringify(response, null, 2)}
              </pre>
            </div>
          </div>
        )}
      </div>
      <footer style={{ textAlign: 'center', marginTop: '30px', color: '#475569', fontSize: '12px' }}>
        Built for SRM Full Stack Engineering Challenge • 2026
      </footer>
    </div>
  );
}

export default App;