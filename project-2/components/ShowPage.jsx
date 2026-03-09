import { useLocation, useNavigate } from "react-router-dom";

export default function ShowPage() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const show = state?.show;

  if (!show) return <div className="text-white p-6">No show data found.</div>;

  return (
    <div className="bg-gray-950 min-h-screen text-white">
      {/* Hero backdrop blur */}
      <div
        className="relative w-full h-64 bg-cover bg-center"
        style={{ backgroundImage: `url(${show.image?.original})` }}
      >
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
        <button
          onClick={() => navigate("/")}
          className="absolute top-6 left-6 text-yellow-400 hover:text-yellow-300 text-sm font-semibold z-10"
        >
          ← Back
        </button>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-6 py-10 flex flex-col items-center text-center">
        <img
          src={show.image?.original}
          alt={show.name}
          className="rounded-2xl w-48 shadow-2xl shadow-black -mt-24 border-4 border-gray-800"
        />
        <h1 className="text-4xl font-bold text-yellow-400 mt-6 tracking-tight">
          {show.name}
        </h1>
        <div className="flex gap-2 flex-wrap justify-center mt-3">
          {show.genres?.map((g) => (
            <span
              key={g}
              className="text-xs bg-gray-800 border border-gray-700 text-gray-300 px-3 py-1 rounded-full"
            >
              {g}
            </span>
          ))}
        </div>
        <div className="flex gap-6 mt-4 text-sm text-gray-400">
          {show.network?.name && <span>📺 {show.network.name}</span>}
          {show.rating?.average && <span>⭐ {show.rating.average}</span>}
          {show.status && <span>🎬 {show.status}</span>}
          {show.premiered && <span>📅 {show.premiered}</span>}
        </div>
        <p className="text-gray-300 mt-6 leading-relaxed max-w-xl">
          {show.summary?.replace(/<[^>]+>/g, "")}
        </p>
      </div>
    </div>
  );
}
