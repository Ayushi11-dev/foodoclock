import { useState } from "react";
import { Sparkles } from "lucide-react";
import FilterBar from "../components/FilterBar";
import MenuItem from "../components/MenuItem";
import { recommendations } from "../data/menuData";

export default function Recommendations() {
  const [filter, setFilter] = useState("all");
  const filtered = recommendations.filter((item) =>
    filter === "all" ? true : item.type === filter
  );

  return (
    <div className="px-4 md:px-10 py-6 bg-jungle min-h-screen">
      <div className="flex items-center gap-2 mb-2">
        <Sparkles className="text-brass" size={28} />
        <h2 className="text-3xl font-extrabold text-brass">Recommended For You</h2>
      </div>
      <p className="text-brass/50 mb-4">Curated picks based on what everyone's loving right now</p>

      <FilterBar activeFilter={filter} setActiveFilter={setFilter} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        {filtered.map((item) => (
          <div key={item.id} className="relative">
            <span className="absolute top-2 left-2 z-10 bg-brass text-cblack text-xs font-bold px-2 py-1 rounded-full shadow">
              {item.tag}
            </span>
            <div className="pt-6">
              <MenuItem item={item} />
            </div>
            <p className="text-xs text-brass/40 mt-1 ml-2">From: {item.restaurant}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
