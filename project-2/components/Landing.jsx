import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Landing() {
  const [characters, setCharacters] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [loadingChars, setLoadingChars] = useState(true);
  const [loadingVehicles, setLoadingVehicles] = useState(true);
  const [activeTab, setActiveTab] = useState("characters"); // "characters" or "vehicles"

  const navigate = useNavigate();

  // Fetch characters — 6 pages = ~60 characters
  useEffect(() => {
    async function fetchCharacters() {
      const page1 = await fetch("https://swapi.dev/api/people/?page=1").then(
        (r) => r.json(),
      );
      const page2 = await fetch("https://swapi.dev/api/people/?page=2").then(
        (r) => r.json(),
      );
      const page3 = await fetch("https://swapi.dev/api/people/?page=3").then(
        (r) => r.json(),
      );
      const page4 = await fetch("https://swapi.dev/api/people/?page=4").then(
        (r) => r.json(),
      );
      const page5 = await fetch("https://swapi.dev/api/people/?page=5").then(
        (r) => r.json(),
      );
      const page6 = await fetch("https://swapi.dev/api/people/?page=6").then(
        (r) => r.json(),
      );

      const all = [
        ...page1.results,
        ...page2.results,
        ...page3.results,
        ...page4.results,
        ...page5.results,
        ...page6.results,
      ];

      const withId = all.map((char) => ({
        ...char,
        id: char.url.split("/").filter(Boolean).pop(),
      }));

      setCharacters(withId);
      setLoadingChars(false);
    }

    fetchCharacters();
  }, []);

  // Fetch vehicles — 4 pages = ~40 vehicles
  useEffect(() => {
    async function fetchVehicles() {
      const page1 = await fetch("https://swapi.dev/api/vehicles/?page=1").then(
        (r) => r.json(),
      );
      const page2 = await fetch("https://swapi.dev/api/vehicles/?page=2").then(
        (r) => r.json(),
      );
      const page3 = await fetch("https://swapi.dev/api/vehicles/?page=3").then(
        (r) => r.json(),
      );
      const page4 = await fetch("https://swapi.dev/api/vehicles/?page=4").then(
        (r) => r.json(),
      );

      const all = [
        ...page1.results,
        ...(page2.results ?? []),
        ...(page3.results ?? []),
        ...(page4.results ?? []),
      ];

      const withId = all.map((v) => ({
        ...v,
        id: v.url.split("/").filter(Boolean).pop(),
      }));

      setVehicles(withId);
      setLoadingVehicles(false);
    }

    fetchVehicles();
  }, []);

  const CHAR_PALETTE = [
    { bg: "#1a1a2e", accent: "#e8c84a" },
    { bg: "#0d1b2a", accent: "#4fc3f7" },
    { bg: "#1c1007", accent: "#ff8c00" },
    { bg: "#12001f", accent: "#bf5fff" },
    { bg: "#001a0e", accent: "#00e676" },
    { bg: "#1a0000", accent: "#ff5252" },
  ];

  const VEH_PALETTE = [
    { bg: "#0f1923", accent: "#4fc3f7" },
    { bg: "#1a1207", accent: "#ff8c00" },
    { bg: "#0e1a0e", accent: "#00e676" },
    { bg: "#1a0f1a", accent: "#bf5fff" },
    { bg: "#1a1a0a", accent: "#e8c84a" },
    { bg: "#1a0a0a", accent: "#ff5252" },
  ];

  const loading = activeTab === "characters" ? loadingChars : loadingVehicles;

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(ellipse at 50% 0%, #0d1117 0%, #020408 100%)",
        fontFamily: "'Orbitron', sans-serif",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;900&family=Exo+2:wght@300;400;600&display=swap');

        .char-card {
          position: relative;
          cursor: pointer;
          border-radius: 4px;
          overflow: hidden;
          transition: transform 0.22s cubic-bezier(.17,.67,.42,1.3), box-shadow 0.22s ease;
          aspect-ratio: 2/3;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(255,255,255,0.06);
        }
        .char-card:hover {
          transform: scale(1.06) translateY(-4px);
          box-shadow: 0 20px 50px rgba(0,0,0,0.7), 0 0 30px var(--accent);
        }
        .char-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(160deg, rgba(255,255,255,0.04) 0%, transparent 60%);
          pointer-events: none;
        }
        .char-card .overlay {
          position: absolute;
          inset: 0;
          background: rgba(0,0,0,0);
          transition: background 0.22s ease;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 14px;
        }
        .char-card:hover .overlay { background: rgba(0,0,0,0.72); }
        .char-card .overlay-text {
          opacity: 0;
          transform: translateY(8px);
          transition: opacity 0.22s ease, transform 0.22s ease;
        }
        .char-card:hover .overlay-text { opacity: 1; transform: translateY(0); }

        .char-initial {
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 900;
          letter-spacing: -2px;
          line-height: 1;
        }
        .char-name-badge {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          padding: 10px 12px;
          background: linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 100%);
          font-family: 'Exo 2', sans-serif;
          font-size: 0.68rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          transition: opacity 0.22s;
        }
        .char-card:hover .char-name-badge { opacity: 0; }

        /* Vehicle card is wider (landscape ratio) */
        .veh-card {
          position: relative;
          cursor: pointer;
          border-radius: 4px;
          overflow: hidden;
          transition: transform 0.22s cubic-bezier(.17,.67,.42,1.3), box-shadow 0.22s ease;
          aspect-ratio: 3/2;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(255,255,255,0.06);
        }
        .veh-card:hover {
          transform: scale(1.04) translateY(-4px);
          box-shadow: 0 20px 50px rgba(0,0,0,0.7), 0 0 30px var(--accent);
        }
        .veh-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(160deg, rgba(255,255,255,0.04) 0%, transparent 60%);
          pointer-events: none;
        }
        .veh-card .overlay {
          position: absolute;
          inset: 0;
          background: rgba(0,0,0,0);
          transition: background 0.22s ease;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 14px;
        }
        .veh-card:hover .overlay { background: rgba(0,0,0,0.75); }
        .veh-card .overlay-text {
          opacity: 0;
          transform: translateY(8px);
          transition: opacity 0.22s ease, transform 0.22s ease;
        }
        .veh-card:hover .overlay-text { opacity: 1; transform: translateY(0); }
        .veh-name-badge {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          padding: 10px 12px;
          background: linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 100%);
          font-family: 'Exo 2', sans-serif;
          font-size: 0.68rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          transition: opacity 0.22s;
        }
        .veh-card:hover .veh-name-badge { opacity: 0; }

        .char-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px;
          padding: 16px;
        }
        @media (min-width: 480px)  { .char-grid { grid-template-columns: repeat(3, 1fr); } }
        @media (min-width: 768px)  { .char-grid { grid-template-columns: repeat(4, 1fr); } }
        @media (min-width: 1024px) { .char-grid { grid-template-columns: repeat(5, 1fr); } }
        @media (min-width: 1280px) { .char-grid { grid-template-columns: repeat(6, 1fr); gap: 12px; } }

        .veh-grid {
          display: grid;
          grid-template-columns: repeat(1, 1fr);
          gap: 10px;
          padding: 16px;
        }
        @media (min-width: 480px)  { .veh-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (min-width: 768px)  { .veh-grid { grid-template-columns: repeat(3, 1fr); } }
        @media (min-width: 1024px) { .veh-grid { grid-template-columns: repeat(4, 1fr); } }
        @media (min-width: 1280px) { .veh-grid { grid-template-columns: repeat(4, 1fr); gap: 12px; } }

        @keyframes blink { 0%,100%{opacity:.4} 50%{opacity:1} }
        .dot1 { width:8px;height:8px;border-radius:50%;background:#e8c84a;animation:blink 1.2s ease-in-out infinite; }
        .dot2 { width:8px;height:8px;border-radius:50%;background:#4fc3f7;animation:blink 1.2s ease-in-out infinite;animation-delay:.2s; }
        .dot3 { width:8px;height:8px;border-radius:50%;background:#bf5fff;animation:blink 1.2s ease-in-out infinite;animation-delay:.4s; }

        .tab-btn {
          background: none;
          border: none;
          cursor: pointer;
          font-family: 'Orbitron', sans-serif;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          padding: 10px 24px;
          transition: color 0.2s;
          position: relative;
        }
        .tab-btn::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 2px;
          background: currentColor;
          transform: scaleX(0);
          transition: transform 0.2s;
        }
        .tab-btn.active::after { transform: scaleX(1); }
      `}</style>

      {/* Header */}
      <div style={{ padding: "28px 16px 0", textAlign: "center" }}>
        <p
          style={{
            fontFamily: "'Orbitron',sans-serif",
            fontSize: "0.7rem",
            letterSpacing: "6px",
            textTransform: "uppercase",
            color: "#4fc3f7",
            opacity: 0.7,
            margin: "0 0 6px",
          }}
        >
          Star Wars Universe
        </p>
        <h1
          style={{
            fontFamily: "'Orbitron',sans-serif",
            fontSize: "clamp(1.4rem,4vw,2.4rem)",
            fontWeight: 900,
            color: "#e8c84a",
            letterSpacing: "2px",
            margin: "0 0 20px",
          }}
        >
          {activeTab === "characters" ? "Characters" : "Vehicles"}
        </h1>

        {/* Tab switcher */}
        <div
          style={{
            display: "inline-flex",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            marginBottom: 4,
          }}
        >
          <button
            className={`tab-btn ${activeTab === "characters" ? "active" : ""}`}
            style={{
              color:
                activeTab === "characters"
                  ? "#e8c84a"
                  : "rgba(255,255,255,0.3)",
            }}
            onClick={() => setActiveTab("characters")}
          >
            Characters
          </button>
          <button
            className={`tab-btn ${activeTab === "vehicles" ? "active" : ""}`}
            style={{
              color:
                activeTab === "vehicles" ? "#4fc3f7" : "rgba(255,255,255,0.3)",
            }}
            onClick={() => setActiveTab("vehicles")}
          >
            Vehicles
          </button>
        </div>
      </div>

      {/* Loading dots */}
      {loading ? (
        <div
          style={{
            display: "flex",
            gap: 10,
            justifyContent: "center",
            padding: "100px 0",
          }}
        >
          <div className="dot1" />
          <div className="dot2" />
          <div className="dot3" />
        </div>
      ) : activeTab === "characters" ? (
        // ── Characters grid ──────────────────────────────────────
        <div className="char-grid">
          {characters.map((char, i) => {
            const p = CHAR_PALETTE[i % CHAR_PALETTE.length];
            const initials = char.name
              .split(" ")
              .map((w) => w[0])
              .join("")
              .slice(0, 2)
              .toUpperCase();

            return (
              <div
                key={char.id}
                className="char-card"
                style={{ "--accent": p.accent, background: p.bg }}
                onClick={() =>
                  navigate(`/character/${char.id}`, {
                    state: { character: char },
                  })
                }
              >
                <span
                  className="char-initial"
                  style={{ color: p.accent, opacity: 0.2 }}
                >
                  {initials}
                </span>
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage:
                      "repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.06) 2px,rgba(0,0,0,0.06) 4px)",
                    pointerEvents: "none",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    top: 10,
                    right: 10,
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: p.accent,
                    boxShadow: `0 0 8px ${p.accent}`,
                  }}
                />
                <div className="char-name-badge" style={{ color: p.accent }}>
                  {char.name}
                </div>
                <div className="overlay">
                  <div className="overlay-text">
                    <p
                      style={{
                        color: p.accent,
                        fontFamily: "'Orbitron',sans-serif",
                        fontSize: "0.72rem",
                        fontWeight: 700,
                        margin: "0 0 4px",
                      }}
                    >
                      {char.name}
                    </p>
                    <p
                      style={{
                        color: "rgba(255,255,255,0.5)",
                        fontFamily: "'Exo 2',sans-serif",
                        fontSize: "0.62rem",
                        margin: 0,
                        letterSpacing: "1px",
                        textTransform: "uppercase",
                      }}
                    >
                      View Profile →
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        // ── Vehicles grid ─────────────────────────────────────────
        <div className="veh-grid">
          {vehicles.map((veh, i) => {
            const p = VEH_PALETTE[i % VEH_PALETTE.length];
            // Use vehicle class abbreviation as the monogram
            const abbr = veh.name
              .split(" ")
              .map((w) => w[0])
              .join("")
              .slice(0, 3)
              .toUpperCase();

            return (
              <div
                key={veh.id}
                className="veh-card"
                style={{ "--accent": p.accent, background: p.bg }}
                onClick={() =>
                  navigate(`/vehicle/${veh.id}`, { state: { vehicle: veh } })
                }
              >
                {/* Big faded abbreviation as background texture */}
                <span
                  style={{
                    fontFamily: "'Orbitron',sans-serif",
                    fontSize: "clamp(2rem,6vw,4.5rem)",
                    fontWeight: 900,
                    color: p.accent,
                    opacity: 0.12,
                    letterSpacing: -1,
                    userSelect: "none",
                  }}
                >
                  {abbr}
                </span>

                {/* Horizontal scanlines */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage:
                      "repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(0,0,0,0.05) 3px,rgba(0,0,0,0.05) 6px)",
                    pointerEvents: "none",
                  }}
                />

                {/* Vehicle class badge — top left */}
                <div
                  style={{
                    position: "absolute",
                    top: 10,
                    left: 10,
                    background: `${p.accent}22`,
                    border: `1px solid ${p.accent}44`,
                    borderRadius: 2,
                    padding: "2px 7px",
                    fontFamily: "'Exo 2',sans-serif",
                    fontSize: "0.55rem",
                    color: p.accent,
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                  }}
                >
                  {veh.vehicle_class}
                </div>

                {/* Accent dot */}
                <div
                  style={{
                    position: "absolute",
                    top: 10,
                    right: 10,
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: p.accent,
                    boxShadow: `0 0 8px ${p.accent}`,
                  }}
                />

                <div className="veh-name-badge" style={{ color: p.accent }}>
                  {veh.name}
                </div>

                <div className="overlay">
                  <div className="overlay-text">
                    <p
                      style={{
                        color: p.accent,
                        fontFamily: "'Orbitron',sans-serif",
                        fontSize: "0.72rem",
                        fontWeight: 700,
                        margin: "0 0 4px",
                      }}
                    >
                      {veh.name}
                    </p>
                    <p
                      style={{
                        color: "rgba(255,255,255,0.4)",
                        fontFamily: "'Exo 2',sans-serif",
                        fontSize: "0.6rem",
                        margin: "0 0 6px",
                        textTransform: "uppercase",
                        letterSpacing: "1px",
                      }}
                    >
                      {veh.manufacturer}
                    </p>
                    <p
                      style={{
                        color: "rgba(255,255,255,0.5)",
                        fontFamily: "'Exo 2',sans-serif",
                        fontSize: "0.62rem",
                        margin: 0,
                        letterSpacing: "1px",
                        textTransform: "uppercase",
                      }}
                    >
                      View Details →
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
