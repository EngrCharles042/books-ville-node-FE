import { useNavigate } from "react-router-dom";
import { PricingCard } from "./PricingCard.jsx";
import { useData } from "../../../hooks/useData.js";
import { GoBackButton } from "./Pagination.jsx";

const PLANS = [
  {
    key: "LIGHT",
    plan: "basic",
    title: "Light",
    emoji: "😴",
    price: 15000,
    tone: "gray",
    headerLabel: "Basic",
    description:
      "Enjoy reading at a leisurely pace — occasionally dip into novels for relaxation without diving into extensive reading sessions.",
    features: {
      unlimitedAccess: false,
      offlineReading: false,
      exclusiveDeals: false,
      specialSupport: false,
      onlineReading: true,
      reviews: true,
    },
  },
  {
    key: "CASUAL",
    plan: "popular",
    title: "Casual",
    emoji: "🤔",
    price: 35000,
    tone: "green",
    headerLabel: "Most Popular",
    description:
      "Engage with reading regularly without needing to dive into extensive or complex texts.",
    features: {
      unlimitedAccess: false,
      offlineReading: false,
      exclusiveDeals: true,
      specialSupport: true,
      onlineReading: true,
      reviews: true,
    },
  },
  {
    key: "VORACIOUS",
    plan: "best",
    title: "Voracious",
    emoji: "😋",
    price: 50000,
    tone: "dark",
    headerLabel: "Best Deal",
    description:
      "Constantly hungry for new books — explore diverse genres and topics with boundless enthusiasm.",
    features: {
      unlimitedAccess: true,
      offlineReading: true,
      exclusiveDeals: true,
      specialSupport: true,
      onlineReading: true,
      reviews: true,
    },
  },
];

export const Subscriptions = ({
  handleStatus,
  setStatusTitle,
  setStatusMessage,
  setStatusColor,
}) => {
  const navigate = useNavigate();
  const { subscription } = useData();

  return (
    <div className="container mx-auto max-w-7xl px-4 lg:px-6 py-6 md:py-10">
      <GoBackButton onClick={() => navigate(-1)} />

      <h1 className="text-3xl md:text-4xl font-bold text-black tracking-wide mt-6 mb-2">
        My Subscriptions
      </h1>
      <p className="text-neutral-500 mb-8">
        Pick the plan that fits how you read.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {PLANS.map((p) => (
          <PricingCard
            key={p.key}
            plan={p.plan}
            planKey={p.key}
            title={p.title}
            emoji={p.emoji}
            price={p.price}
            description={p.description}
            tone={p.tone}
            headerLabel={p.headerLabel}
            features={p.features}
            isCurrentSubscription={subscription === p.key}
            handleStatus={handleStatus}
            setStatusTitle={setStatusTitle}
            setStatusMessage={setStatusMessage}
            setStatusColor={setStatusColor}
          />
        ))}
      </div>
    </div>
  );
};
