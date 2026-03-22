import { useMemo, useState } from "react";
import RestaurantCard from "../components/RestaurantCard";
import FilterBar from "../components/FilterBar";
import SearchBar from "../components/SearchBar";
import QuickBar from "../components/QuickBar";
import { restaurants } from "../data/menuData";

export default function Home({ onSelectRestaurant }) {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [nearbyOnly, setNearbyOnly] = useState(false);
  const [topRatedOnly, setTopRatedOnly] = useState(false);

  const filteredRestaurants = useMemo(() => {
    let list = [...restaurants];
    const q = search.toLowerCase().trim();
    list = list.filter((r) => {
      const matchType = filter === "all" ? true : r.menu.some((i) => i.type === filter);
      const matchSearch = q === "" || r.name.toLowerCase().includes(q) || r.cuisine.toLowerCase().includes(q) || r.menu.some((i) => i.name.toLowerCase().includes(q));
      const matchNearby = nearbyOnly ? r.distance <= 2 : true;
      const matchTopRated = topRatedOnly ? r.rating >= 4.5 : true;
      return matchType && matchSearch && matchNearby && matchTopRated;
    });
    if (topRatedOnly) list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [filter, search, nearbyOnly, topRatedOnly]);

  return (
    <div className="px-4 md:px-10 py-6 bg-jungle min-h-screen">
      <div className="mb-6 text-center">
        <h1 className="text-3xl font-extrabold text-brass">🍴 Order Your Favourite Food</h1>
        <p className="text-brass/50 mt-1">Fresh, fast, and delivered to your door</p>
      </div>

      <SearchBar search={search} setSearch={setSearch} />
      <QuickBar
        nearbyOnly={nearbyOnly}
        setNearbyOnly={setNearbyOnly}
        topRatedOnly={topRatedOnly}
        setTopRatedOnly={setTopRatedOnly}
      />
      <FilterBar activeFilter={filter} setActiveFilter={setFilter} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
        {filteredRestaurants.map((r) => (
          <RestaurantCard key={r.id} restaurant={r} onClick={() => onSelectRestaurant(r)} />
        ))}
      </div>

      {filteredRestaurants.length === 0 && (
        <div className="text-center mt-16 text-brass/40">
          <p className="text-5xl mb-4">🍽️</p>
          <p className="text-lg font-medium">No restaurants found</p>
          <p className="text-sm">Try changing your filters or search term</p>
        </div>
      )}
    </div>
  );
}
