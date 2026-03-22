export default function QuickBar({ nearbyOnly, setNearbyOnly, topRatedOnly, setTopRatedOnly }) {
  return (
    <div className="flex flex-wrap gap-3 my-4">
      <button
        onClick={() => setNearbyOnly((v) => !v)}
        className={`px-4 py-2 rounded-full text-sm font-semibold border-2 transition-all duration-200 ${
          nearbyOnly
            ? "bg-brass text-cblack border-brass"
            : "bg-transparent text-brass border-coffee hover:border-brass"
        }`}
      >
        📍 Nearby Restaurants
      </button>

      <button
        onClick={() => setTopRatedOnly((v) => !v)}
        className={`px-4 py-2 rounded-full text-sm font-semibold border-2 transition-all duration-200 ${
          topRatedOnly
            ? "bg-brass text-cblack border-brass"
            : "bg-transparent text-brass border-coffee hover:border-brass"
        }`}
      >
        ⭐ Top Rated
      </button>
    </div>
  );
}
