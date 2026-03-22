export default function FilterBar({ activeFilter, setActiveFilter }) {
  const filters = [
    { label: "All", value: "all", emoji: "🍽️" },
    { label: "Veg", value: "veg", emoji: "🥦" },
    { label: "Non-Veg", value: "non-veg", emoji: "🍗" },
  ];

  return (
    <div className="flex gap-3 my-4 flex-wrap">
      {filters.map((f) => (
        <button
          key={f.value}
          onClick={() => setActiveFilter(f.value)}
          className={`px-5 py-2 rounded-full text-sm font-semibold border-2 transition-all duration-200
            ${
              activeFilter === f.value
                ? "bg-brass text-cblack border-brass"
                : "bg-transparent text-brass border-coffee hover:border-brass"
            }`}
        >
          {f.emoji} {f.label}
        </button>
      ))}
    </div>
  );
}
