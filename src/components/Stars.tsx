/**
 * Row of five stars, filled up to `rating` (rounded). Pure/presentational so it
 * works in both server and client components.
 */
export default function Stars({
  rating = 5,
  className = "",
}: {
  rating?: number;
  className?: string;
}) {
  const filled = Math.round(rating);
  return (
    <div
      className={`inline-flex items-center gap-0.5 ${className}`}
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className="h-4 w-4"
          fill={i < filled ? "#f5a623" : "currentColor"}
          aria-hidden="true"
        >
          <path d="M10 1.6l2.47 5.006 5.525.803-3.998 3.897.944 5.503L10 16.213l-4.941 2.597.944-5.503L2.005 7.41l5.525-.803L10 1.6z" />
        </svg>
      ))}
    </div>
  );
}
