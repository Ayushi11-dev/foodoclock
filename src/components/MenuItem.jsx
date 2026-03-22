import { Plus, Minus } from "lucide-react";
import { useCart } from "../context/CartContext";
import StarRating from "./StarRating";

export default function MenuItem({ item }) {
  const { cartItems, addToCart, updateQty } = useCart();
  const cartItem = cartItems.find((i) => i.id === item.id);

  return (
    <div className="flex gap-4 bg-jet rounded-xl p-4 hover:shadow-md transition-all duration-200 border border-coffee/20">
      <img
        src={item.image}
        alt={item.name}
        className="w-24 h-24 rounded-lg object-cover flex-shrink-0"
      />
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <span className={`w-3 h-3 rounded-full border-2 ${item.type === "veg" ? "border-green-400 bg-green-400" : "border-red-400 bg-red-400"}`} />
          <h4 className="font-semibold text-brass">{item.name}</h4>
        </div>
        <StarRating rating={item.rating} />
        <p className="text-coffee font-bold mt-1">₹{item.price}</p>
      </div>
      <div className="flex items-center self-end">
        {cartItem ? (
          <div className="flex items-center gap-2 bg-cblack border border-coffee rounded-full px-2 py-1">
            <button onClick={() => updateQty(item.id, cartItem.qty - 1)} className="text-brass hover:text-brass/70">
              <Minus size={16} />
            </button>
            <span className="text-sm font-bold w-4 text-center text-brass">{cartItem.qty}</span>
            <button onClick={() => addToCart(item)} className="text-brass hover:text-brass/70">
              <Plus size={16} />
            </button>
          </div>
        ) : (
          <button
            onClick={() => addToCart(item)}
            className="bg-brass hover:bg-coffee text-cblack text-sm px-4 py-2 rounded-full transition-all duration-200 active:scale-95 font-semibold"
          >
            + Add
          </button>
        )}
      </div>
    </div>
  );
}
