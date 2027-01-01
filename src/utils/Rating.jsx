const Star = ({ filled, size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={filled ? "#f59e0b" : "none"}
    stroke={filled ? "#f59e0b" : "#d1d5db"}
    strokeWidth="2"
    strokeLinejoin="round"
    aria-hidden="true"
    className="shrink-0"
  >
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77 5.82 21l1.18-6.88-5-4.87 6.91-1.01L12 2z" />
  </svg>
);

export const Rating = ({ rate = 0, size = 18 }) => {
  const stars = Math.max(0, Math.min(5, Math.round(Number(rate) || 0)));
  return (
    <div
      className="flex items-center gap-1"
      role="img"
      aria-label={`${stars} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} filled={i < stars} size={size} />
      ))}
    </div>
  );
};
