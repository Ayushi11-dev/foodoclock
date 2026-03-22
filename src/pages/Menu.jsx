import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import MenuItem from "../components/MenuItem";
import FilterBar from "../components/FilterBar";
import StarRating from "../components/StarRating";

export default function Menu({ restaurant, onBack }) {
  const [filter, setFilter] = useState("all");
  const filtered = restaurant.menu.filter((item) =>
    filter === "all" ? true : item.type === filter
  );

  return (
    <div className="px-4 md:px-10 py-6 bg-jungle min-h-screen">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-brass hover:text-brass/70 mb-4 font-medium transition"
      >
        <ArrowLeft size={20} /> Back to Restaurants
      </button>

      <div className="flex items-center gap-4 mb-4 bg-jet p-4 rounded-2xl border border-coffee/20">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-20 h-20 rounded-xl object-cover shadow"
        />
        <div>
          <h2 className="text-2xl font-extrabold text-brass">{restaurant.name}</h2>
          <p className="text-brass/50">{restaurant.cuisine}</p>
          <div className="flex items-center gap-3 mt-1">
            <StarRating rating={restaurant.rating} />
            <span className="text-xs text-brass/40">🕒 {restaurant.deliveryTime}</span>
            <span className="text-xs text-brass/40">📍 {restaurant.distance} km</span>
          </div>
        </div>
      </div>

      <FilterBar activeFilter={filter} setActiveFilter={setFilter} />

      <div className="space-y-4 mt-4">
        {filtered.map((item) => (
          <MenuItem key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
