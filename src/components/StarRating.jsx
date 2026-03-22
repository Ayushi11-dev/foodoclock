export default function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-1">
      <span className="text-brass">★</span>
      <span className="text-sm font-semibold text-brass/80">{rating}</span>
    </div>
  );
}
