import { ShoppingCart, UtensilsCrossed } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Navbar({ onNavigate, currentPage }) {
  const { totalItems, setIsCartOpen } = useCart();

  return (
    <nav className="sticky top-0 z-40 bg-cblack shadow-md px-4 md:px-6 py-4 flex items-center justify-between border-b border-jet">
      <div
        className="flex items-center gap-2 text-brass font-bold text-2xl cursor-pointer"
        onClick={() => onNavigate("home")}
      >
        <UtensilsCrossed size={28} />
        <span>Food O'Clock</span>
      </div>

      <div className="hidden md:flex gap-6 text-sm font-medium">
        <button
          onClick={() => onNavigate("home")}
          className={`transition hover:text-brass ${
            currentPage === "home"
              ? "text-brass border-b-2 border-brass"
              : "text-brass/60"
          }`}
        >
          Restaurants
        </button>
        <button
          onClick={() => onNavigate("recommendations")}
          className={`transition hover:text-brass ${
            currentPage === "recommendations"
              ? "text-brass border-b-2 border-brass"
              : "text-brass/60"
          }`}
        >
          For You ✨
        </button>
      </div>

      <button
        onClick={() => setIsCartOpen(true)}
        className="relative p-2 rounded-full bg-jet hover:bg-coffee transition"
      >
        <ShoppingCart className="text-brass" size={24} />
        {totalItems > 0 && (
          <span className="absolute -top-1 -right-1 bg-brass text-cblack text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold animate-bounce">
            {totalItems}
          </span>
        )}
      </button>
    </nav>
  );
}
