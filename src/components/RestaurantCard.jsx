import StarRating from "./StarRating";

export default function RestaurantCard({ restaurant, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-jet rounded-2xl shadow-md overflow-hidden cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group border border-coffee/30"
    >
      <div className="overflow-hidden h-44">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-4 bg-jet">
        <h3 className="text-lg font-bold text-brass">{restaurant.name}</h3>
        <p className="text-sm text-brass/50">{restaurant.cuisine}</p>
        <div className="flex items-center justify-between mt-2">
          <StarRating rating={restaurant.rating} />
          <div className="flex gap-2">
            <span className="text-xs text-brass/50 bg-cblack px-2 py-1 rounded-full">
              🕒 {restaurant.deliveryTime}
            </span>
            <span className="text-xs text-brass bg-coffee/30 px-2 py-1 rounded-full">
              📍 {restaurant.distance} km
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
