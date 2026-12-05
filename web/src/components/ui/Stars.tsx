/*
 * Five plum stars for parent reviews (BUILD-BRIEF §4). Never animated.
 * Reviews on the live site are all 5 stars; `rating` exists so a different
 * value can't be shown by accident with the wrong label.
 */
export function Stars({ rating = 5, size = 18 }: { rating?: 5; size?: number }) {
  return (
    <span role="img" aria-label={`Rated ${rating} out of 5`} className="flex gap-[3px]">
      {Array.from({ length: rating }, (_, i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path
            d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"
            fill="currentColor"
            className="text-ink"
          />
        </svg>
      ))}
    </span>
  );
}
