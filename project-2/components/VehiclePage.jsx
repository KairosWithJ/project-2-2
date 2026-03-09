import { useState, useEffect } from "react";
import { useNavigate, useLocation, useParams } from "react-router-dom";

export default function VehiclePage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { state } = useLocation();

  const [vehicle, setVehicle] = useState(
    state && state.vehicle ? state.vehicle : null,
  );
  const from = state?.from ?? "characters";
  const [films, setFilms] = useState([]);
  const [pilots, setPilots] = useState([]);
  const [loading, setLoading] = useState(!state?.vehicle);

  // Fetch vehicle if navigated to directly via URL
  useEffect(() => {
    if (!vehicle && id) {
      fetch(`https://swapi.dev/api/vehicles/${id}/`)
        .then((res) => res.json())
        .then((data) => setVehicle(data))
        .finally(() => setLoading(false));
    }
  }, [id]);

  // Once we have the vehicle, fetch its films and pilots
  useEffect(() => {
    if (!vehicle) return;

    if (vehicle.films?.length) {
      Promise.all(
        vehicle.films.map((url) =>
          fetch(url.replace("http://", "https://")).then((res) => res.json()),
        ),
      ).then((data) => setFilms(data));
    }

    if (vehicle.pilots?.length) {
      Promise.all(
        vehicle.pilots.map((url) =>
          fetch(url.replace("http://", "https://")).then((res) => res.json()),
        ),
      ).then((data) => setPilots(data));
    }
  }, [vehicle]);

  if (loading || !vehicle) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#020408",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <p style={{ color: "#4fc3f7", fontFamily: "sans-serif" }}>Loading...</p>
      </div>
    );
  }

  // Abbreviation for the avatar monogram e.g. "AT-AT Walker" → "AA"
  const initials = vehicle.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#020408",
        color: "#fff",
        fontFamily: "sans-serif",
      }}
    >
      {/* Back button — top left, same as CharacterPage */}
      <button
        onClick={() => navigate("/", { state: { tab: from } })}
        style={{
          position: "absolute",
          top: 80,
          left: 24,
          background: "none",
          border: "none",
          color: "#4fc3f7",
          cursor: "pointer",
          fontSize: "0.9rem",
          padding: 0,
          zIndex: 10,
        }}
      >
        ← Back
      </button>

      {/* Everything centered — same structure as CharacterPage */}
      <div
        style={{
          maxWidth: 600,
          margin: "0 auto",
          padding: "60px 24px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        {/* Avatar — initials until local images are added */}
        <div
          style={{
            width: 120,
            height: 120,
            borderRadius: 8,
            background: "rgba(79,195,247,0.1)",
            border: "1px solid rgba(79,195,247,0.3)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 24,
            fontSize: "2rem",
            fontWeight: 700,
            color: "#4fc3f7",
            letterSpacing: 2,
            fontFamily: "'Orbitron', sans-serif",
          }}
        >
          {initials}
        </div>

        {/* Name */}
        <h1
          style={{
            fontSize: "2rem",
            color: "#4fc3f7",
            margin: "0 0 8px",
            fontWeight: 700,
            fontFamily: "'Orbitron', sans-serif",
          }}
        >
          {vehicle.name}
        </h1>

        {/* Model + manufacturer row — same as CharacterPage's homeworld row */}
        <p
          style={{
            color: "rgba(255,255,255,0.4)",
            margin: "0 0 4px",
            fontSize: "0.85rem",
          }}
        >
          {vehicle.model}
        </p>
        <p
          style={{
            color: "rgba(255,255,255,0.25)",
            margin: "0 0 16px",
            fontSize: "0.75rem",
          }}
        >
          by {vehicle.manufacturer}
        </p>

        {/* Meta row — class / crew / passengers */}
        <div
          style={{
            display: "flex",
            gap: 20,
            justifyContent: "center",
            flexWrap: "wrap",
            marginBottom: 24,
            color: "rgba(255,255,255,0.5)",
            fontSize: "0.85rem",
          }}
        >
          {vehicle.vehicle_class !== "unknown" && (
            <span>Class: {vehicle.vehicle_class}</span>
          )}
          {vehicle.crew !== "unknown" && <span>👤 Crew: {vehicle.crew}</span>}
          {vehicle.passengers !== "unknown" && (
            <span>🪑 Passengers: {vehicle.passengers}</span>
          )}
        </div>

        {/* Films as chips — same as CharacterPage */}
        {films.length > 0 && (
          <div
            style={{
              display: "flex",
              gap: 8,
              flexWrap: "wrap",
              justifyContent: "center",
              marginBottom: 32,
            }}
          >
            {films
              .sort((a, b) => a.episode_id - b.episode_id)
              .map((film) => (
                <div
                  key={film.episode_id}
                  style={{
                    padding: "4px 12px",
                    border: "1px solid rgba(255,255,255,0.15)",
                    borderRadius: 20,
                    fontSize: "0.75rem",
                    color: "rgba(255,255,255,0.6)",
                  }}
                >
                  Episode: {film.episode_id} - {film.title}
                </div>
              ))}
          </div>
        )}

        {/* Stats grid — same layout as CharacterPage */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))",
            gap: 20,
            width: "100%",
            marginBottom: 32,
          }}
        >
          {vehicle.length !== "unknown" && (
            <Stat label="Length" value={`${vehicle.length} m`} />
          )}
          {vehicle.max_atmosphering_speed !== "unknown" && (
            <Stat label="Max Speed" value={vehicle.max_atmosphering_speed} />
          )}
          {vehicle.cargo_capacity !== "unknown" && (
            <Stat
              label="Cargo"
              value={`${Number(vehicle.cargo_capacity).toLocaleString()} kg`}
            />
          )}
          {vehicle.consumables !== "unknown" && (
            <Stat label="Consumables" value={vehicle.consumables} />
          )}
          {vehicle.cost_in_credits !== "unknown" && (
            <Stat
              label="Cost"
              value={`${Number(vehicle.cost_in_credits).toLocaleString()} cr`}
            />
          )}
        </div>

        {/* Pilots — clicking one goes to their CharacterPage */}
        {pilots.length > 0 && (
          <div style={{ width: "100%" }}>
            <p
              style={{
                fontSize: "0.6rem",
                letterSpacing: "2px",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.35)",
                marginBottom: 12,
              }}
            >
              Known Pilots
            </p>
            <div
              style={{
                display: "flex",
                gap: 8,
                flexWrap: "wrap",
                justifyContent: "center",
              }}
            >
              {pilots.map((pilot) => {
                const pilotId = pilot.url.split("/").filter(Boolean).pop();
                return (
                  <div
                    key={pilotId}
                    onClick={() =>
                      navigate(`/character/${pilotId}`, {
                        state: { character: pilot },
                      })
                    }
                    style={{
                      padding: "6px 14px",
                      border: "1px solid rgba(232,200,74,0.3)",
                      borderRadius: 20,
                      fontSize: "0.75rem",
                      color: "#e8c84a",
                      cursor: "pointer",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.background =
                        "rgba(232,200,74,0.08)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.background = "transparent")
                    }
                  >
                    {pilot.name}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 4,
        textAlign: "center",
      }}
    >
      <span
        style={{
          fontSize: "0.6rem",
          letterSpacing: "2px",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.35)",
        }}
      >
        {label}
      </span>
      <span style={{ fontSize: "0.9rem", fontWeight: 600, color: "#fff" }}>
        {value}
      </span>
    </div>
  );
}
