import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const lifeEvents = [
  {
    id: "having-a-child",
    title: "Family & children",
    description: "Support for parents at every stage — from pregnancy to your child's early years.",
    bg: "#FFF0EC",
    accent: "#F4A58A",
    image: "having_a_baby",
  },
  {
    id: "moving-house",
    title: "Moving & house",
    description: "Navigate housing applications, grants, and everything you need to settle in.",
    bg: "#FFF4EC",
    accent: "#F4C08A",
    image: "moving_house",
  },
  {
    id: "work-career",
    title: "Work & career",
    description: "Explore employment support, skills upgrading, and career transition resources.",
    bg: "#ECF0FF",
    accent: "#8AA4F4",
    image: "work_career",
  },
  {
    id: "health-caregiving",
    title: "Health & caregiving",
    description: "Find help for medical needs, eldercare, disability support, and caregiver resources.",
    bg: "#F0FAFF",
    accent: "#8AC8F4",
    image: "health_caregiving",
  },
];

const quickLinks = ["Budget 2026", "Child LifeSG Credits (CLC)", "Large Families Scheme", "NS Pre-enlistment"];

// Image paths for life event illustrations
const illustrations = {
  having_a_baby: "/having-a-child.png",
  moving_house: "/moving-house.png",
  work_career: "/work-career.png",
  health_caregiving: "/health-caregiving.png",
};

export default function LifeSG() {
  const navigate = useNavigate();
  const [hoveredCard, setHoveredCard] = useState(null);
  const [showModal, setShowModal] = useState(true);
  const [showSpeechBubble, setShowSpeechBubble] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [hoveredTag, setHoveredTag] = useState(null);
  const [selectedLifeEvent, setSelectedLifeEvent] = useState(null);
  const familyCardRef = useRef(null);
  const bubbleTimerRef = useRef(null);

  useEffect(() => {
    setShowModal(true);
    return () => clearTimeout(bubbleTimerRef.current);
  }, []);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      alert(`Searching for: ${searchQuery}`);
      setSearchQuery("");
    }
  };

  const handleSearchKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleQuickLinkClick = (tag) => {
    alert(`You selected: ${tag}`);
  };

  const handleCardClick = (eventId) => {
    if (eventId === "having-a-child") setShowSpeechBubble(false);
    setSelectedLifeEvent(eventId);
  };

  const closeEventPopup = () => {
    setSelectedLifeEvent(null);
  };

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
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=DM+Sans:wght@700&display=swap');
        * { box-sizing: border-box; }
        html, body, #root { 
          background: #FAFAFA;
          width: 100vw;
          height: 100%;
          margin: 0 !important;
          padding: 0 !important;
          overflow-x: hidden;
          font-family: 'Inter', system-ui, sans-serif;
        }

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

        .hero-section {
          background: linear-gradient(160deg, #FFF5F4 0%, #FFF9F0 50%, #F5F5FF 100%);
          padding: 40px 0 36px 0;
        }
        .hero-content {
          padding: 0 24px;
        }
        .hero-title {
          font-size: clamp(28px, 6vw, 42px);
          font-weight: 700;
          line-height: 1.18;
          letter-spacing: -1px;
          color: #1A1A2E;
          margin-bottom: 24px;
          text-align: left;
        }

        .search-bar {
          display: flex;
          align-items: center;
          background: white;
          border: 1.5px solid #E0E0E0;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 2px 12px rgba(0,0,0,0.06);
        }
        .search-input {
          flex: 1;
          border: none;
          outline: none;
          padding: 14px 16px;
          font-size: 15px;
          font-family: inherit;
          color: #333;
          background: transparent;
        }
        .search-input::placeholder {
          color: #999;
        }
        .search-btn {
          background: #2563EB;
          border: none;
          padding: 14px 18px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s ease;
        }
        .search-btn:hover {
          background: #1d4ed8;
        }
        .search-btn:active {
          background: #1e40af;
        }

        .quick-links {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 20px;
        }
        .quick-link-tag {
          background: white;
          border: 1.5px solid #E8E8E8;
          border-radius: 5px;
          padding: 7px 14px;
          font-size: 13px;
          font-weight: 500;
          color: #444;
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.2s ease;
          box-shadow: 0 1px 4px rgba(0,0,0,0.05);
        }
        .quick-link-tag:hover {
          background: #333;
          color: white;
          border-color: #333;
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }

        .events-section {
          padding: 36px 0 48px 0;
        }
        .events-content {
          padding: 0 24px;
        }
        .section-title {
          font-size: 22px;
          font-weight: 700;
          color: #1A1A2E;
          margin-bottom: 24px;
          letter-spacing: -0.3px;
          text-align: left;
        }

        .events-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 20px;
        }

        @media (min-width: 900px) {
          .events-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 1100px) {
          .events-grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }

        .event-card {
          background: white;
          border-radius: 18px;
          overflow: hidden;
          cursor: pointer;
          transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.25s ease;
          box-shadow: 0 2px 12px rgba(0,0,0,0.06);
          border: 1.5px solid #F0F0F0;
        }
        .event-card:hover {
          transform: scale(1.04) translateY(-3px);
          box-shadow: 0 12px 32px rgba(0,0,0,0.12);
          border-color: transparent;
        }
        .event-card-highlighted {
          border-color: #2563EB !important;
          box-shadow: 0 0 0 3px rgba(37,99,235,0.25), 0 2px 12px rgba(0,0,0,0.06) !important;
          animation: pulseHighlight 1.8s ease-in-out infinite;
        }
        @keyframes pulseHighlight {
          0%, 100% { box-shadow: 0 0 0 3px rgba(37,99,235,0.25), 0 2px 12px rgba(0,0,0,0.06); }
          50% { box-shadow: 0 0 0 6px rgba(37,99,235,0.12), 0 2px 12px rgba(0,0,0,0.06); }
        }

        .card-anchor {
          position: relative;
        }
        .speech-bubble {
          position: absolute;
          bottom: calc(100% + 14px);
          left: 50%;
          transform: translateX(-50%);
          background: #1A1A2E;
          color: white;
          font-size: 13px;
          font-weight: 500;
          line-height: 1.45;
          padding: 10px 14px 10px 14px;
          border-radius: 10px;
          white-space: nowrap;
          z-index: 50;
          pointer-events: auto;
          display: flex;
          align-items: center;
          gap: 10px;
          animation: bubblePop 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .speech-bubble-close {
          background: none;
          border: none;
          color: rgba(255,255,255,0.6);
          font-size: 16px;
          line-height: 1;
          cursor: pointer;
          padding: 0;
          display: flex;
          align-items: center;
          transition: color 0.15s ease;
          flex-shrink: 0;
        }
        .speech-bubble-close:hover {
          color: white;
        }
        .speech-bubble::after {
          content: '';
          position: absolute;
          top: 100%;
          left: 50%;
          transform: translateX(-50%);
          border: 7px solid transparent;
          border-top-color: #1A1A2E;
        }
        @keyframes bubblePop {
          from { opacity: 0; transform: translateX(-50%) scale(0.85); }
          to   { opacity: 1; transform: translateX(-50%) scale(1); }
        }
        .event-card-image {
          width: 100%;
          aspect-ratio: 16/9;
          overflow: hidden;
        }
        .event-card-body {
          padding: 18px 20px 22px;
          text-align: left;
        }
        .event-card-title {
          font-size: 17px;
          font-weight: 700;
          color: #1A1A2E;
          margin-bottom: 8px;
          letter-spacing: -0.2px;
          text-align: left;
        }
        .event-card-desc {
          font-size: 13.5px;
          color: #666;
          line-height: 1.55;
          text-align: left;
        }

        .footer {
          background: white;
          border-top: 1px solid #F0F0F0;
          padding: 36px 0 40px 0;
        }
        .footer-inner {
          padding: 0 24px;
          text-align: center;
        }
        .footer-note {
          font-size: 13px;
          color: #888;
          line-height: 1.6;
        }

        @media (max-width: 600px) {
          .hero-section { padding: 28px 20px 28px; }
          .events-section { padding: 28px 16px 40px; }
          .events-grid { grid-template-columns: 1fr; gap: 14px; }
          .event-card:hover { transform: scale(1.02) translateY(-2px); }
        }

        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }
        .modal-content {
          background: white;
          border-radius: 16px;
          padding: 40px;
          max-width: 500px;
          width: 90%;
          text-align: center;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
          animation: slideUp 0.3s ease-out;
        }
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .modal-title {
          font-size: 24px;
          font-weight: 700;
          color: #1A1A2E;
          margin-bottom: 16px;
          letter-spacing: -0.5px;
        }
        .modal-text {
          font-size: 15px;
          color: #666;
          line-height: 1.6;
          margin-bottom: 28px;
        }
        .modal-close-btn {
          background: #2563EB;
          color: white;
          border: none;
          padding: 12px 32px;
          font-size: 15px;
          font-weight: 600;
          border-radius: 8px;
          cursor: pointer;
          transition: background 0.2s ease;
        }
        .modal-close-btn:hover {
          background: #1d4ed8;
        }

        .event-popup-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: flex-end;
          justify-content: center;
          z-index: 999;
        }
        .event-popup-content {
          background: linear-gradient(160deg, #FFF5F4 0%, #FFF9F0 50%, #F5F5FF 100%);
          width: 100%;
          max-width: 600px;
          border-radius: 16px 16px 0 0;
          padding: 0;
          max-height: 90vh;
          overflow-y: auto;
          position: relative;
          animation: slideUpPopup 0.3s ease-out;
          display: flex;
          flex-direction: column;
        }
        @keyframes slideUpPopup {
          from {
            transform: translateY(100%);
          }
          to {
            transform: translateY(0);
          }
        }
        .event-popup-header {
          display: flex;
          justify-content: flex-end;
          align-items: flex-start;
          padding: 20px 24px 0 24px;
          margin-bottom: 0;
        }
        .event-popup-title {
          font-size: 24px;
          font-weight: 700;
          color: #1A1A2E;
          letter-spacing: -0.5px;
          margin: 0;
          padding: 40px 24px 48px 24px;
          text-align: center;
        }
        .event-popup-close-btn {
          background: none;
          border: none;
          font-size: 28px;
          color: #999;
          cursor: pointer;
          padding: 0;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: color 0.2s ease;
          flex-shrink: 0;
        }
        .event-popup-close-btn:hover {
          color: #333;
        }
        .event-popup-options {
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding: 0 24px;
          margin-bottom: 80px;
          flex-grow: 1;
        }
        .event-option-btn {
          background: white;
          border: 1.5px solid #E8E8E8;
          border-radius: 8px;
          padding: 14px 16px;
          font-size: 14px;
          font-weight: 500;
          color: #333;
          cursor: pointer;
          transition: all 0.2s ease;
          text-align: center;
          width: 280px;
          margin: 0 auto;
        }
        .event-option-btn:hover {
          background: #333;
          color: white;
          border-color: #333;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }
        .event-popup-back-btn {
          color: #E8352A;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          text-align: center;
          background: none;
          border: none;
          padding: 16px 24px 40px 24px;
          transition: opacity 0.2s ease;
          margin-top: auto;
        }
        .event-popup-back-btn:hover {
          opacity: 0.8;
        }

        @media (min-width: 768px) {
          .event-popup-overlay {
            align-items: center;
          }
          .event-popup-content {
            border-radius: 16px;
            max-height: 70vh;
          }
        }
      `}</style>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2 className="modal-title">Welcome to LifeSG Reimagined</h2>
            <p className="modal-text">
              This is a design concept showcasing a reimagined information architecture for LifeSG's official website. Please note that some interactive features are still in development. Explore how we can make government services more accessible and intuitive for Singaporeans across different life stages.
            </p>
            <button className="modal-close-btn" onClick={() => {
                setShowModal(false);
                bubbleTimerRef.current = setTimeout(() => setShowSpeechBubble(true), 800);
              }}>
              Got it
            </button>
          </div>
        </div>
      )}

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

      {/* Hero */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Find government services and information easily</h1>

          <div className="search-bar">
            <input
              className="search-input"
              type="text"
              placeholder="Search LifeSG"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleSearchKeyPress}
            />
            <button className="search-btn" aria-label="Search" onClick={handleSearch}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="7.5" cy="7.5" r="5.5" stroke="white" strokeWidth="2"/>
                <line x1="11.5" y1="11.5" x2="16" y2="16" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
          </div>

          <div className="quick-links">
            {quickLinks.map((tag) => (
              <span 
                key={tag} 
                className="quick-link-tag"
                onClick={() => alert(`Clicked: ${tag}`)}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Life Events */}
      <section className="events-section">
        <div className="events-content">
          <h2 className="section-title">Life events</h2>
          <div className="events-grid">
            {lifeEvents.map((event) => {
              const isFamilyCard = event.id === "having-a-child";
              const cardEl = (
                <div
                  key={event.id}
                  className={`event-card${isFamilyCard && showSpeechBubble ? " event-card-highlighted" : ""}`}
                  ref={isFamilyCard ? familyCardRef : undefined}
                  onMouseEnter={() => setHoveredCard(event.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  onClick={() => handleCardClick(event.id)}
                  style={{ cursor: "pointer" }}
                >
                  <div
                    className="event-card-image"
                    style={{ background: event.bg }}
                  >
                    <img
                      src={illustrations[event.image]}
                      alt={event.title}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>
                  <div className="event-card-body">
                    <div className="event-card-title">{event.title}</div>
                    <div className="event-card-desc">{event.description}</div>
                  </div>
                </div>
              );

              if (isFamilyCard) {
                return (
                  <div key={event.id} className="card-anchor">
                    {showSpeechBubble && (
                      <div className="speech-bubble">
                        Check out the reimagined IA by clicking here
                        <button
                          className="speech-bubble-close"
                          onClick={(e) => { e.stopPropagation(); setShowSpeechBubble(false); }}
                          aria-label="Dismiss"
                        >
                          ×
                        </button>
                      </div>
                    )}
                    {cardEl}
                  </div>
                );
              }
              return cardEl;
            })}
          </div>
        </div>
      </section>

      {/* Event Popup */}
      {selectedLifeEvent === "having-a-child" && (
        <div className="event-popup-overlay">
          <div className="event-popup-content">
            <div className="event-popup-header">
              <button className="event-popup-close-btn" onClick={closeEventPopup}>×</button>
            </div>
            <h2 className="event-popup-title">What best describes your situation?</h2>
            <div className="event-popup-options">
              <button className="event-option-btn" onClick={() => navigate('/expecting-child')}>
                Expecting a child
              </button>
              <button className="event-option-btn" onClick={() => alert("Child is below 12 months - Feature in development")}>
                Child is below 12 months
              </button>
              <button className="event-option-btn" onClick={() => alert("Child is above 12 months - Feature in development")}>
                Child is above 12 months
              </button>
            </div>
            <button className="event-popup-back-btn" onClick={closeEventPopup}>
              Go Back
            </button>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="footer">
        <div className="footer-inner">
          <p className="footer-note">
            This prototype focuses on reimagining the primary information architecture and life-event browsing experience. Supporting footer content, utility links, and secondary website regions have been simplified and are represented as this placeholder.
          </p>
        </div>
      </footer>

    </div>
  );
}
