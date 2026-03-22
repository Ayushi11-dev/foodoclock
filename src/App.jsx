import { useState } from "react";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import CartDrawer from "./components/CartDrawer";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Recommendations from "./pages/Recommendations";

export default function App() {
  const [page, setPage] = useState("home");
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);

  const handleSelectRestaurant = (restaurant) => {
    setSelectedRestaurant(restaurant);
    setPage("menu");
  };

  const handleNavigate = (p) => {
    setPage(p);
    if (p !== "menu") setSelectedRestaurant(null);
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-jungle text-brass font-sans">
        <Navbar onNavigate={handleNavigate} currentPage={page} />
        {page === "home" && <Home onSelectRestaurant={handleSelectRestaurant} />}
        {page === "menu" && selectedRestaurant && (
          <Menu restaurant={selectedRestaurant} onBack={() => handleNavigate("home")} />
        )}
        {page === "recommendations" && <Recommendations />}
        <CartDrawer />
      </div>
    </CartProvider>
  );
}
