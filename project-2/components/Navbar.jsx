export default function Navbar() {
  return (
    <nav className="w-full bg-gray-950 border-b border-gray-800 px-6 py-4 flex items-center justify-between sticky top-0 z-50">
      <style>{`
        @keyframes rainbow-pump {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.4); }
        }
        .rainbow-text {
          background: linear-gradient(90deg, #ff0000, #ff7700, #ffff00, #00ff00, #0000ff, #8b00ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: rainbow-pump 1.5s ease-in-out infinite;
          display: inline-block;
        }
        @keyframes rainbow-border {
          0%   { border-color: #ff0000; }
          17%  { border-color: #ff7700; }
          33%  { border-color: #ffff00; }
          50%  { border-color: #00ff00; }
          67%  { border-color: #0000ff; }
          83%  { border-color: #8b00ff; }
          100% { border-color: #ff0000; }
        }
        .ad-banner {
          animation: rainbow-border 3s linear infinite;
          border: 3px solid;
          width: 800px;
        }
      `}</style>

      <h1 className="text-xl font-bold text-yellow-400 tracking-tight">
        Movie API Puller
      </h1>

      <div className="ad-banner flex items-center justify-center py-4 rounded-sm">
        <h2 className="text-sm font-bold rainbow-text">Pay me money for Ads</h2>
      </div>

      <div className="flex items-center gap-3">
        <input
          type="text"
          placeholder="Search for a show..."
          className="bg-gray-800 text-white placeholder-gray-500 border border-gray-700 rounded-full px-5 py-2 w-64 focus:outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20 transition"
        />
        <button className="bg-yellow-400 hover:bg-yellow-300 text-gray-950 font-semibold px-5 py-2 rounded-full transition">
          Search
        </button>
      </div>
    </nav>
  );
}
