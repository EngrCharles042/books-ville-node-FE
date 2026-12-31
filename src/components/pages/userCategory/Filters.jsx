import { useEffect, useState } from "react";

const GENRES = [
  { value: "FANTASY", label: "Fantasy" },
  { value: "ROMANCE", label: "Romance" },
  { value: "NON_FICTION", label: "Non-fiction" },
  { value: "ADVENTURE", label: "Adventure" },
  { value: "HORROR", label: "Horror" },
  { value: "MUSICAL", label: "Musical" },
  { value: "SPIRITUAL", label: "Spiritual" },
];

const BUDGETS = [
  { value: 1, label: "Below ₦10,000" },
  { value: 2, label: "₦10,000 – ₦20,000" },
  { value: 3, label: "₦20,000 – ₦25,000" },
  { value: 4, label: "Above ₦25,000" },
];

const RATINGS = [
  { value: 1, label: "1 Star & up" },
  { value: 2, label: "2 Stars & up" },
  { value: 3, label: "3 Stars & up" },
  { value: 4, label: "4 Stars & up" },
  { value: 5, label: "5 Stars" },
];

const Chevron = ({ open }) => (
  <svg
    className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    aria-hidden="true"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
  </svg>
);

const ClearButton = ({ onClick, disabled }) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    className="text-xs font-medium text-red-500 hover:text-red-600 disabled:text-gray-300 disabled:cursor-not-allowed transition focus:outline-none focus:ring-2 focus:ring-red-500 rounded px-1"
  >
    clear
  </button>
);

const Section = ({ title, onClear, clearDisabled, children }) => (
  <div className="py-4 border-b border-gray-100 last:border-b-0">
    <div className="flex items-center justify-between mb-3">
      <h3 className="text-base font-semibold text-zinc-900">{title}</h3>
      {onClear && <ClearButton onClick={onClear} disabled={clearDisabled} />}
    </div>
    {children}
  </div>
);

export const Filters = ({ setFilterData, setDep }) => {
  const [selectedGenres, setSelectedGenres] = useState({});
  const [selectedRating, setSelectedRating] = useState("");
  const [selectedBudget, setSelectedBudget] = useState("");
  const [showMoreGenres, setShowMoreGenres] = useState(false);
  const [showMoreBudgets, setShowMoreBudgets] = useState(false);
  const [showMoreRatings, setShowMoreRatings] = useState(false);

  useEffect(() => {
    const data = GENRES.reduce(
      (acc, { value }) => {
        acc[value] = selectedGenres[value] ? value : "";
        return acc;
      },
      { rating: selectedRating === "" ? "" : String(selectedRating), budget: selectedBudget === "" ? "" : String(selectedBudget) },
    );
    setFilterData(data);
    setDep();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedGenres, selectedRating, selectedBudget]);

  const toggleGenre = (g) =>
    setSelectedGenres((s) => ({ ...s, [g]: !s[g] }));

  const genresToShow = showMoreGenres ? GENRES : GENRES.slice(0, 2);
  const budgetsToShow = showMoreBudgets ? BUDGETS : BUDGETS.slice(0, 2);
  const ratingsToShow = showMoreRatings ? RATINGS : RATINGS.slice(0, 3);

  const anyGenreSelected = Object.values(selectedGenres).some(Boolean);

  return (
    <form className="bg-white rounded-lg border border-gray-100 p-5">
      <div className="text-xl font-bold text-zinc-900 mb-1">Filters</div>

      <Section
        title="Genre"
        onClear={() => setSelectedGenres({})}
        clearDisabled={!anyGenreSelected}
      >
        <div className="flex flex-col gap-2">
          {genresToShow.map((g) => (
            <label
              key={g.value}
              className="flex items-center gap-2 cursor-pointer text-sm text-zinc-900 hover:text-green-700 transition"
            >
              <input
                type="checkbox"
                checked={!!selectedGenres[g.value]}
                onChange={() => toggleGenre(g.value)}
                className="w-4 h-4 accent-green-500 cursor-pointer"
              />
              {g.label}
            </label>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setShowMoreGenres((v) => !v)}
          className="mt-3 flex items-center gap-1 text-sm font-semibold text-emerald-700 hover:text-emerald-800 transition focus:outline-none focus:ring-2 focus:ring-green-500 rounded"
        >
          {showMoreGenres ? "Show less" : "Show more"}
          <Chevron open={showMoreGenres} />
        </button>
      </Section>

      <Section
        title="Budget"
        onClear={() => setSelectedBudget("")}
        clearDisabled={selectedBudget === ""}
      >
        <div className="flex flex-col gap-2">
          {budgetsToShow.map((b) => (
            <label
              key={b.value}
              className="flex items-center gap-2 cursor-pointer text-sm text-zinc-900 hover:text-green-700 transition"
            >
              <input
                type="radio"
                name="budget"
                checked={selectedBudget === b.value}
                onChange={() => setSelectedBudget(b.value)}
                className="w-4 h-4 accent-green-500 cursor-pointer"
              />
              {b.label}
            </label>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setShowMoreBudgets((v) => !v)}
          className="mt-3 flex items-center gap-1 text-sm font-semibold text-emerald-700 hover:text-emerald-800 transition focus:outline-none focus:ring-2 focus:ring-green-500 rounded"
        >
          {showMoreBudgets ? "Show less" : "Show more"}
          <Chevron open={showMoreBudgets} />
        </button>
      </Section>

      <Section
        title="Rating"
        onClear={() => setSelectedRating("")}
        clearDisabled={selectedRating === ""}
      >
        <div className="flex flex-col gap-2">
          {ratingsToShow.map((r) => (
            <label
              key={r.value}
              className="flex items-center gap-2 cursor-pointer text-sm text-zinc-900 hover:text-green-700 transition"
            >
              <input
                type="radio"
                name="rating"
                checked={selectedRating === r.value}
                onChange={() => setSelectedRating(r.value)}
                className="w-4 h-4 accent-green-500 cursor-pointer"
              />
              {r.label}
            </label>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setShowMoreRatings((v) => !v)}
          className="mt-3 flex items-center gap-1 text-sm font-semibold text-emerald-700 hover:text-emerald-800 transition focus:outline-none focus:ring-2 focus:ring-green-500 rounded"
        >
          {showMoreRatings ? "Show less" : "Show more"}
          <Chevron open={showMoreRatings} />
        </button>
      </Section>
    </form>
  );
};
