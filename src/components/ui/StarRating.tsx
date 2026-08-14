export function StarRating({ rating, className }: { rating: number; className?: string }) {
  return (
    <div className={className} role="img" aria-label={`Rated ${rating} out of 5 stars`}>
      <span aria-hidden="true" className="text-gold tracking-wide">
        {"★".repeat(rating)}
        <span className="opacity-25">{"★".repeat(5 - rating)}</span>
      </span>
    </div>
  );
}
