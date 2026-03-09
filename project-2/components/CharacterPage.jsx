import { useState, useEffect } from "react";
import { useNavigate, useLocation, useParams } from "react-router-dom";

export default function CharacterPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { state } = useLocation();

  const [character, setCharacter] = useState(state?.character ?? null);
  const [homeworld, setHomeworld] = useState(null);
  const [films, setFilms] = useState([]);
  const [loading, setLoading] = useState(!state?.character);

  useEffect(() => {
    if (!character && id) {
      fetch(`https://swapi.dev/api/people/${id}/`)
        .then((res) => res.json())
        .then((data) => setCharacter(data))
        .finally(() => setLoading(false));
    }
  }, [id]);

  useEffect(() => {
    if (!character) return;

    fetch(character.homeworld.replace("http://", "https://"))
      .then((res) => res.json())
      .then((data) => setHomeworld(data));

    if (character.films?.length) {
      Promise.all(
        character.films.map((url) =>
          fetch(url.replace("http://", "https://")).then((res) => res.json()),
        ),
      ).then((data) => setFilms(data));
    }
  }, [character]);

  if (loading || !character) {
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
        <p style={{ color: "#e8c84a", fontFamily: "sans-serif" }}>Loading...</p>
      </div>
    );
  }

  // Get initials for the avatar placeholder e.g. "Luke Skywalker" → "LS"
  const initials = character.name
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
      {/* Back button — top left */}
      <button
        onClick={() => navigate("/")}
        style={{
          position: "absolute",
          top: 80,
          left: 24,
          background: "none",
          border: "none",
          color: "#e8c84a",
          cursor: "pointer",
          fontSize: "0.9rem",
          padding: 0,
        }}
      >
        ← Back
      </button>

      {/* Everything centered */}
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
        {/* Avatar — shows initials until  add a real image */}
        <div
          style={{
            width: 120,
            height: 120,
            borderRadius: 8,
            background: "rgba(232,200,74,0.1)",
            border: "1px solid rgba(232,200,74,0.3)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 24,
            fontSize: "2rem",
            fontWeight: 700,
            color: "#e8c84a",
            letterSpacing: 2,
          }}
        >
          {initials}
        </div>

        {/* Name */}
        <h1
          style={{
            fontSize: "2rem",
            color: "#e8c84a",
            margin: "0 0 16px",
            fontWeight: 700,
          }}
        >
          {character.name}
        </h1>

        {/* Homeworld + gender + birth year in a row */}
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
          {homeworld && homeworld.name !== "unknown" && (
            <span>🌍 {homeworld.name}</span>
          )}
          {character.gender !== "unknown" && character.gender !== "n/a" && (
            <span>⚧ {character.gender}</span>
          )}
          {character.birth_year !== "unknown" && (
            <span>📅 {character.birth_year}</span>
          )}
        </div>

        {/* Films sort by episode id */}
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

        {/* Stats in a centered grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))",
            gap: 20,
            width: "100%",
          }}
        >
          {character.height !== "unknown" && (
            <Stat label="Height" value={`${character.height} cm`} />
          )}
          {character.mass !== "unknown" && (
            <Stat label="Mass" value={`${character.mass} kg`} />
          )}
          {character.eye_color !== "unknown" && (
            <Stat label="Eyes" value={character.eye_color} />
          )}
          {character.hair_color !== "unknown" && (
            <Stat label="Hair" value={character.hair_color} />
          )}
          {character.skin_color !== "unknown" && (
            <Stat label="Skin" value={character.skin_color} />
          )}
          {homeworld?.climate !== "unknown" && (
            <Stat label="Climate" value={homeworld?.climate} />
          )}
          {homeworld?.terrain !== "unknown" && (
            <Stat label="Terrain" value={homeworld?.terrain} />
          )}
          {homeworld?.population !== "unknown" && (
            <Stat
              label="Population"
              value={Number(homeworld?.population).toLocaleString()}
            />
          )}
        </div>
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
