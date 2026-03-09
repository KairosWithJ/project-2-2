import { useNavigate } from "react-router-dom";
import CharacterSearch from "./CharacterSearch";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <nav
      style={{
        width: "100%",
        background: "rgba(2, 4, 8, 0.92)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(232, 200, 74, 0.15)",
        padding: "0 24px",
        height: 64,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
        zIndex: 50,
        fontFamily: "'Orbitron', sans-serif",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;900&family=Exo+2:wght@300;400;600&display=swap');

        .nav-logo { cursor: pointer; display: flex; flex-direction: column; gap: 1px; }
        .nav-logo-top { font-size: 0.55rem; letter-spacing: 5px; text-transform: uppercase; color: #4fc3f7; opacity: 0.7; font-family: 'Exo 2', sans-serif; font-weight: 300; }
        .nav-logo-main { font-size: 1rem; font-weight: 900; letter-spacing: 2px; color: #e8c84a; text-transform: uppercase; line-height: 1; text-shadow: 0 0 20px rgba(232,200,74,0.4); }

        .nav-link {
          background: none;
          border: none;
          cursor: pointer;
          font-family: 'Orbitron', sans-serif;
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          padding: 8px 12px;
          border-radius: 2px;
          transition: color 0.15s, background 0.15s;
        }
        .nav-link:hover { background: rgba(255,255,255,0.05); }

        .search-wrap {
          display: flex;
          align-items: center;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 3px;
          overflow: visible;
          transition: border-color 0.2s;
          position: relative;
        }
        .search-wrap:focus-within {
          border-color: rgba(232,200,74,0.6);
          box-shadow: 0 0 16px rgba(232,200,74,0.12);
        }
        .nav-divider { width: 1px; height: 28px; background: rgba(255,255,255,0.08); flex-shrink: 0; }
        .search-label {
          background: #e8c84a;
          color: #020408;
          font-family: 'Orbitron', sans-serif;
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
          padding: 10px 16px;
          white-space: nowrap;
          display: flex;
          align-items: center;
          gap: 6px;
          user-select: none;
          pointer-events: none;
        }
      `}</style>

      {/* Logo */}
      <div className="nav-logo" onClick={() => navigate("/")}>
        <span className="nav-logo-top">The Galaxy's</span>
        <span className="nav-logo-main">Star Wars Database</span>
      </div>

      {/* Search */}
      <div className="search-wrap">
        <CharacterSearch />
        <div className="nav-divider" />
        <div className="search-label">
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          Search
        </div>
      </div>
    </nav>
  );
}
