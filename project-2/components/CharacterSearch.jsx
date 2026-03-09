import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function CharacterSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const debounceRef = useRef(null);

  const handleChange = (e) => {
    const val = e.target.value;
    setQuery(val);

    clearTimeout(debounceRef.current);

    if (!val.trim()) {
      setResults([]);
      return;
    }

    debounceRef.current = setTimeout(() => {
      searchAll(val);
    }, 300);
  };

  const searchAll = (term) => {
    setLoading(true);

    // Fire both API searches at the same time
    const searchCharacters = fetch(
      `https://swapi.dev/api/people/?search=${term}`,
    )
      .then((res) => res.json())
      .then((data) =>
        (data.results ?? []).map((char) => ({
          ...char,
          id: char.url.split("/").filter(Boolean).pop(),
          type: "character", // tag so we know which page to navigate to
        })),
      );

    const searchVehicles = fetch(
      `https://swapi.dev/api/vehicles/?search=${term}`,
    )
      .then((res) => res.json())
      .then((data) =>
        (data.results ?? []).map((veh) => ({
          ...veh,
          id: veh.url.split("/").filter(Boolean).pop(),
          type: "vehicle", // tag so we know which page to navigate to
        })),
      );

    // Wait for both to finish then combine into one list
    Promise.all([searchCharacters, searchVehicles])
      .then(([chars, vehs]) => {
        setResults([...chars, ...vehs]);
      })
      .finally(() => setLoading(false));
  };

  const goToResult = (result) => {
    // Use the type tag to decide which route to go to
    if (result.type === "character") {
      navigate(`/character/${result.id}`, { state: { character: result } });
    } else {
      navigate(`/vehicle/${result.id}`, { state: { vehicle: result } });
    }

    setQuery("");
    setResults([]);
  };

  return (
    <div style={{ position: "relative" }}>
      <input
        value={query}
        onChange={handleChange}
        placeholder="Search characters & vehicles..."
        style={{
          background: "transparent",
          border: "none",
          outline: "none",
          color: "#fff",
          fontFamily: "'Exo 2', sans-serif",
          fontSize: "0.8rem",
          padding: "9px 16px",
          width: 240,
        }}
      />

      {query.trim() && (
        <div
          style={{
            position: "absolute",
            top: "calc(100% + 6px)",
            right: 0,
            width: 320,
            background: "#080e17",
            border: "1px solid rgba(232,200,74,0.2)",
            borderRadius: 4,
            zIndex: 100,
          }}
        >
          {loading && (
            <p
              style={{
                color: "rgba(255,255,255,0.4)",
                textAlign: "center",
                padding: "16px",
                fontFamily: "'Exo 2', sans-serif",
                fontSize: "0.75rem",
              }}
            >
              Searching...
            </p>
          )}

          {!loading && results.length === 0 && (
            <p
              style={{
                color: "rgba(255,255,255,0.3)",
                textAlign: "center",
                padding: "16px",
                fontFamily: "'Exo 2', sans-serif",
                fontSize: "0.75rem",
              }}
            >
              No results found
            </p>
          )}

          {!loading &&
            results.map((result) => (
              <div
                key={`${result.type}-${result.id}`}
                onClick={() => goToResult(result)}
                style={{
                  padding: "10px 14px",
                  cursor: "pointer",
                  color: "#fff",
                  fontFamily: "'Exo 2', sans-serif",
                  fontSize: "0.82rem",
                  borderBottom: "1px solid rgba(255,255,255,0.05)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 10,
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "rgba(232,200,74,0.07)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "transparent")
                }
              >
                {/* Name */}
                <span>{result.name}</span>

                {/* Badge showing whether it's a character or vehicle */}
                <span
                  style={{
                    fontSize: "0.58rem",
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    padding: "2px 7px",
                    borderRadius: 20,
                    flexShrink: 0,
                    background:
                      result.type === "character"
                        ? "rgba(232,200,74,0.12)"
                        : "rgba(79,195,247,0.12)",
                    color: result.type === "character" ? "#e8c84a" : "#4fc3f7",
                    border:
                      result.type === "character"
                        ? "1px solid rgba(232,200,74,0.25)"
                        : "1px solid rgba(79,195,247,0.25)",
                  }}
                >
                  {result.type}
                </span>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
