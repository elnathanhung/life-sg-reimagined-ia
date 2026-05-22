import React from "react";
import { useNavigate } from "react-router-dom";

export default function ExpectingChild() {
  const navigate = useNavigate();
  return (
    <div style={{
      fontFamily: "'Inter', system-ui, sans-serif",
      background: "#FAFAFA",
      minHeight: "100vh",
      width: "100vw",
      color: "#1A1A2E",
      margin: 0,
      padding: 0,
    }}>
      <style>{`
        .lifesg-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 18px 24px;
          background: white;
          border-bottom: 1px solid #F0F0F0;
          position: sticky;
          top: 0;
          z-index: 100;
        }
        .lifesg-logo {
          font-size: 22px;
          font-weight: 700;
          letter-spacing: -0.5px;
          font-family: 'DM Sans', sans-serif;
        }
        .logo-life { color: #1A1A2E; }
        .logo-sg { color: #E8352A; }
        .kebab-btn {
          background: none;
          border: none;
          cursor: pointer;
          padding: 6px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          align-items: center;
        }
        .kebab-dot {
          width: 20px;
          height: 2px;
          background: #1A1A2E;
        }
        .breadcrumb {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 15px;
          color: #2563EB;
          padding: 24px 24px 0 24px;
        }
        .breadcrumb a {
          color: #2563EB;
          text-decoration: none;
          font-weight: 500;
        }
        .breadcrumb .sep {
          color: #BDBDBD;
        }
        .main-title {
          font-size: 2.2rem;
          font-weight: 700;
          margin: 18px 0 8px 0;
          padding: 0 24px;
          letter-spacing: -1px;
        }
        .main-desc {
          font-size: 1.1rem;
          color: #444;
          margin-bottom: 28px;
          padding: 0 24px;
        }
        .card-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 28px;
          padding: 24px;
        }
        .info-card {
          background: white;
          border: 1.5px solid #E8E8E8;
          border-radius: 18px;
          padding: 28px 24px 22px 24px;
          box-shadow: 0 2px 12px rgba(0,0,0,0.06);
          cursor: pointer;
          transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.25s ease;
        }
        .info-card:hover {
          transform: scale(1.04) translateY(-3px);
          box-shadow: 0 8px 32px rgba(0,0,0,0.12);
        }
        @media (max-width: 700px) {
          .info-card:hover { transform: scale(1.02) translateY(-2px); }
        }
        .info-card-title {
          color: #2563EB;
          font-size: 1.25rem;
          font-weight: 700;
          margin-bottom: 10px;
        }
        .info-card-desc {
          color: #222;
          font-size: 1rem;
        }
        @media (max-width: 700px) {
          .main-title { font-size: 1.5rem; }
          .main-desc { font-size: 1rem; }
          .card-grid {
            grid-template-columns: 1fr;
            gap: 18px;
            padding: 16px;
          }
          .info-card {
            padding: 20px 14px 16px 14px;
          }
        }
      `}</style>
      {/* Nav */}
      <nav className="lifesg-nav">
        <a className="lifesg-logo" href="/" style={{textDecoration: "none", cursor: "pointer"}}>
          <span className="logo-life">Life</span>
          <span className="logo-sg">SG</span>
        </a>
        <button className="kebab-btn" aria-label="Menu">
          <span className="kebab-dot" />
          <span className="kebab-dot" />
          <span className="kebab-dot" />
        </button>
      </nav>
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <a href="#" onClick={e => {e.preventDefault(); navigate("/");}}>Home</a>
        <span className="sep">&gt;</span>
        <a href="/">Family &amp; children</a>
        <span className="sep">&gt;</span>
        <span style={{color: "#1A1A2E", fontWeight: 500}}>Expecting children</span>
      </div>
      {/* Title & Desc */}
      <h1 className="main-title">Expecting children</h1>
      <div className="main-desc">Explore services and government support options available to you during pregnancy and as you prepare to welcome your child.</div>
      {/* Card Grid */}
      <div className="card-grid">
        <div className="info-card">
          <div className="info-card-title">Register your child’s birth</div>
          <div className="info-card-desc">Find out how to register your newborn’s birth with ICA and get their birth certificate within days of delivery.</div>
        </div>
        <div className="info-card">
          <div className="info-card-title">Pregnancy resources & guides</div>
          <div className="info-card-desc">Access MOH-recommended health guides, prenatal care tips, and resources to support a healthy pregnancy journey.</div>
        </div>
        <div className="info-card">
          <div className="info-card-title">Support schemes and subsidies</div>
          <div className="info-card-desc">Learn about Baby Bonus, MediSave grants, and other financial support schemes available to expectant parents.</div>
        </div>
        <div className="info-card">
          <div className="info-card-title">Programmes for first-time parents</div>
          <div className="info-card-desc">Discover parenting programmes, infant care subsidies, and community resources to help you get ready for parenthood.</div>
        </div>
      </div>
      {/* Footer */}
      <footer className="footer" style={{background: "white", borderTop: "1px solid #F0F0F0", padding: "36px 0 40px 0", marginTop: 40}}>
        <div className="footer-inner" style={{padding: "0 24px", textAlign: "center"}}>
          <p className="footer-note" style={{fontSize: 13, color: "#888", lineHeight: 1.6}}>
            This prototype focuses on reimagining the primary information architecture and life-event browsing experience. Supporting footer content, utility links, and secondary website regions have been simplified and are represented as this placeholder.
          </p>
        </div>
      </footer>
    </div>
  );
}
