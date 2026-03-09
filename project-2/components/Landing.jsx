import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Landing() {
  const [shows, setShows] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://api.tvmaze.com/schedule")
      .then((res) => res.json())
      .then((data) => {
        const withImages = [];
        for (const entry of data) {
          if (withImages.length === 50) break;
          if (entry.show.image) withImages.push(entry);
        }
        setShows(withImages);
      });
  }, []);

  return (
    <h1 className="text-yellow text-3xl font-bold text-center mb-6">
      Shows:
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 p-3">
        {shows.map((entry) => (
          <div
            key={entry.id}
            onClick={() =>
              navigate(`/show/${entry.show.id}`, {
                state: { show: entry.show },
              })
            }
            className="cursor-pointer group relative rounded-xl overflow-hidden border border-gray-800 hover:border-yellow-400 transition-all duration-200 hover:scale-105"
          >
            <img
              src={entry.show.image.medium}
              alt={entry.show.name}
              className="w-full aspect-[2/3] object-cover"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/75 transition-all duration-200 flex flex-col justify-end opacity-0 group-hover:opacity-100">
              <div className="p-3">
                <p className="text-white text-sm font-bold">
                  {entry.show.name}
                </p>
                <p className="text-yellow-400 text-xs mt-1">Click to view →</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </h1>
  );
}
