import { X, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function CartDrawer() {
  const { cartItems, isCartOpen, setIsCartOpen, removeFromCart, updateQty, totalPrice } = useCart();

  return (
    <>
      <div
        className={`fixed inset-0 bg-black/60 z-40 transition-opacity duration-300 ${
          isCartOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsCartOpen(false)}
      />

      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-cblack z-50 shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out border-l border-jet ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-jet bg-jet text-brass">
          <div className="flex items-center gap-2 font-bold text-xl">
            <ShoppingBag size={22} />
            Your Cart
          </div>
          <button onClick={() => setIsCartOpen(false)} className="hover:text-brass/60 p-1 rounded-full transition">
            <X size={22} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-brass/40 gap-4">
              <ShoppingBag size={60} strokeWidth={1} />
              <p className="text-lg font-medium">Your cart is empty</p>
              <p className="text-sm">Add items to get started!</p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="flex items-center gap-3 bg-jet rounded-xl p-3 shadow-sm border border-coffee/20">
                <img src={item.image} alt={item.name} className="w-14 h-14 rounded-lg object-cover" />
                <div className="flex-1">
                  <p className="font-semibold text-sm text-brass">{item.name}</p>
                  <p className="text-coffee font-bold text-sm">₹{item.price}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <button
                      onClick={() => updateQty(item.id, item.qty - 1)}
                      className="w-6 h-6 bg-cblack text-brass rounded-full flex items-center justify-center text-lg font-bold hover:bg-coffee transition"
                    >−</button>
                    <span className="text-sm font-semibold w-4 text-center text-brass">{item.qty}</span>
                    <button
                      onClick={() => updateQty(item.id, item.qty + 1)}
                      className="w-6 h-6 bg-cblack text-brass rounded-full flex items-center justify-center text-lg font-bold hover:bg-coffee transition"
                    >+</button>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <p className="text-sm font-bold text-brass">₹{item.price * item.qty}</p>
                  <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-300 transition">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="border-t border-jet px-6 py-4 bg-cblack">
            <div className="flex justify-between text-brass/70 font-semibold text-base mb-3">
              <span>Subtotal</span>
              <span>₹{totalPrice}</span>
            </div>
            <div className="flex justify-between text-brass/50 text-sm mb-4">
              <span>Delivery Fee</span>
              <span className="text-green-400 font-medium">FREE</span>
            </div>
            <div className="flex justify-between text-brass font-bold text-base border-t border-jet pt-3 mb-4">
              <span>Total</span>
              <span className="text-brass text-lg">₹{totalPrice}</span>
            </div>
            <button className="w-full bg-brass hover:bg-coffee active:scale-95 text-cblack font-bold py-3 rounded-2xl transition-all duration-200 text-base">
              Proceed to Checkout →
            </button>
          </div>
        )}
      </div>
    </>
  );
}
