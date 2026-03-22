import { Search, X } from "lucide-react";

export default function SearchBar({ search, setSearch }) {
  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="flex items-center gap-2 bg-jet border border-coffee rounded-full px-4 py-3 shadow-sm focus-within:ring-2 focus-within:ring-brass/40">
        <Search className="text-brass/60" size={20} />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search restaurants, cuisine, dishes..."
          className="w-full outline-none text-sm bg-transparent text-brass placeholder:text-brass/40"
        />
        {search && (
          <button onClick={() => setSearch("")} className="text-brass/60 hover:text-brass">
            <X size={18} />
          </button>
        )}
      </div>
    </div>
  );
}
