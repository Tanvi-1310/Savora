import DashboardCard, { type CardAccent } from "./DashboardCard";
import { dashboardStats } from "../../data/dashboard";

interface MetricPresentation {
  label: string;
  subtitle: string;
  accent: CardAccent;
  order: number;
}

const presentationBySourceTitle: Record<string, MetricPresentation> = {
  Revenue: {
    label: "Total Revenue",
    subtitle: "Recorded service total",
    accent: "saffron",
    order: 1,
  },
  "Today's Orders": {
    label: "Total Orders",
    subtitle: "Active & completed",
    accent: "espresso",
    order: 2,
  },
  Customers: {
    label: "Total Customers",
    subtitle: "Dining guests",
    accent: "sage",
    order: 3,
  },
  "Available Tables": {
    label: "Active Reservations",
    subtitle: "Table bookings",
    accent: "taupe",
    order: 4,
  },
};

function StatsGrid() {
  const orderedStats = [...dashboardStats].sort((a, b) => {
    const orderA = presentationBySourceTitle[a.title]?.order ?? 99;
    const orderB = presentationBySourceTitle[b.title]?.order ?? 99;
    return orderA - orderB;
  });

  return (
    <section
      aria-label="Key performance metrics"
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5"
    >
      {orderedStats.map((stat) => {
        const Icon = stat.icon;
        const meta = presentationBySourceTitle[stat.title];

        return (
          <DashboardCard
            key={stat.title}
            title={meta?.label ?? stat.title}
            value={stat.value}
            subtitle={meta?.subtitle}
            accent={meta?.accent ?? "saffron"}
            icon={<Icon size={18} />}
          />
        );
      })}
    </section>
  );
}

export default StatsGrid;
