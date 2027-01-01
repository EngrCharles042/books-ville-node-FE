import { useState } from "react";

const Star = ({ filled, size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={filled ? "#f59e0b" : "none"}
    stroke={filled ? "#f59e0b" : "#d1d5db"}
    strokeWidth="2"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77 5.82 21l1.18-6.88-5-4.87 6.91-1.01L12 2z" />
  </svg>
);

export const Rate = ({ value, onChange, size = 24 }) => {
  const [internal, setInternal] = useState(value ?? 0);
  const [hover, setHover] = useState(0);
  const current = value ?? internal;
  const shown = hover || current;

  const pick = (n) => {
    if (value === undefined) setInternal(n);
    onChange?.(n);
  };

  return (
    <div className="flex items-center gap-1" role="radiogroup" aria-label="Rating">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => pick(n)}
          onMouseEnter={() => setHover(n)}
          onMouseLeave={() => setHover(0)}
          onFocus={() => setHover(n)}
          onBlur={() => setHover(0)}
          className="p-1 rounded focus:outline-none focus:ring-2 focus:ring-green-500 transition-transform hover:scale-110"
          role="radio"
          aria-checked={current === n}
          aria-label={`${n} ${n === 1 ? "star" : "stars"}`}
        >
          <Star filled={n <= shown} size={size} />
        </button>
      ))}
    </div>
  );
};
