import { Rating } from "./Rating.jsx";
import { formatDate } from "../hooks/formatDate.js";

export const RateCard = ({ rate, rating }) => {
  const initial = (rating?.firstName?.[0] || "?").toUpperCase();
  return (
    <article className="flex gap-4 py-4 border-b border-zinc-200 last:border-b-0">
      <div
        className="w-10 h-10 shrink-0 rounded-full bg-green-100 text-green-700 font-semibold flex items-center justify-center"
        aria-hidden="true"
      >
        {initial}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="text-sm font-semibold text-zinc-800">
            {rating?.firstName} {rating?.lastName}
          </div>
          <div className="text-xs text-zinc-400">
            {rating?.dateCreated ? formatDate(rating.dateCreated) : ""}
          </div>
        </div>
        <div className="mt-1">
          <Rating rate={rate} size={14} />
        </div>
        {rating?.review && (
          <p className="text-sm text-zinc-700 leading-5 mt-2 break-words">
            {rating.review}
          </p>
        )}
      </div>
    </article>
  );
};
