import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { UtensilsCrossed } from "lucide-react";

import type {
  CategoryRevenueMetric,
  OrderStatusMetric,
} from "../../types/analytics";
import type { OrderStatus } from "../../types/order";

interface CategoryAndStatusChartsProps {
  categoryRevenue: CategoryRevenueMetric[];
  selectedCategory: string;
  onResetCategory: () => void;
  totalSampleOrders: number;
  orderStatuses: OrderStatusMetric[];
}

const STATUS_COLORS: Record<OrderStatus, string> = {
  Pending: "#D99A32",
  Preparing: "#241811",
  Ready: "#7C5A2B",
  Served: "#6F7356",
  Cancelled: "#A3937D",
};

interface CategoryTooltipProps {
  active?: boolean;
  payload?: { payload?: CategoryRevenueMetric }[];
}

function CustomCategoryTooltip({ active, payload }: CategoryTooltipProps) {
  if (!active || !payload || payload.length === 0 || !payload[0]?.payload) {
    return null;
  }

  const entry = payload[0].payload;

  return (
    <div className="rounded-xl bg-[#241811] text-[#F5F0E5] border border-[#D99A32]/40 px-3.5 py-2.5 shadow-lg text-xs space-y-1">
      <p className="font-semibold text-[#D99A32]">{entry.category}</p>
      <p className="tabular-nums">
        Revenue:{" "}
        <span className="font-semibold">
          ₹{entry.revenue.toLocaleString("en-IN")}
        </span>
      </p>
      <p className="tabular-nums text-[#F5F0E5]/80">
        Units Sold: <span className="font-semibold">{entry.unitsSold}</span> (
        {entry.sharePercent}%)
      </p>
    </div>
  );
}

interface StatusTooltipProps {
  active?: boolean;
  payload?: { payload?: OrderStatusMetric }[];
}

function CustomStatusTooltip({ active, payload }: StatusTooltipProps) {
  if (!active || !payload || payload.length === 0 || !payload[0]?.payload) {
    return null;
  }

  const entry = payload[0].payload;

  return (
    <div className="rounded-xl bg-[#241811] text-[#F5F0E5] border border-[#D99A32]/40 px-3.5 py-2.5 shadow-lg text-xs space-y-1">
      <p className="font-semibold text-[#D99A32]">{entry.status}</p>
      <p className="tabular-nums">
        Sample Orders:{" "}
        <span className="font-semibold">
          {entry.count} ({entry.sharePercent}%)
        </span>
      </p>
    </div>
  );
}

function CategoryAndStatusCharts({
  categoryRevenue,
  selectedCategory,
  onResetCategory,
  totalSampleOrders,
  orderStatuses,
}: CategoryAndStatusChartsProps) {
  const totalCategoryRevenue = categoryRevenue.reduce(
    (sum, item) => sum + item.revenue,
    0
  );

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
      {/* Category Revenue Chart */}
      <div className="xl:col-span-7 bg-[#FAF7F0] rounded-2xl border border-[#A3937D]/25 shadow-sm p-5 sm:p-6 min-w-0 flex flex-col justify-between">
        <div className="mb-5 flex flex-col sm:flex-row sm:items-start justify-between gap-2">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#A3937D]">
              Sample Order Line-Item Snapshot
            </p>
            <h3 className="font-serif text-2xl font-semibold text-[#241811] mt-0.5">
              Revenue by Menu Category
            </h3>
            <p className="text-xs text-[#241811]/65 mt-1 tabular-nums">
              {selectedCategory === "All"
                ? `₹${totalCategoryRevenue.toLocaleString("en-IN")} across non-cancelled sample orders`
                : `Filtered to ${selectedCategory} · ₹${totalCategoryRevenue.toLocaleString("en-IN")}`}
            </p>
          </div>
        </div>

        {categoryRevenue.length === 0 ? (
          <div className="h-72 flex flex-col items-center justify-center text-center rounded-2xl bg-[#F5F0E5]/70 border border-[#A3937D]/20 p-6">
            <div className="w-10 h-10 rounded-xl bg-[#241811] text-[#D99A32] flex items-center justify-center">
              <UtensilsCrossed size={18} />
            </div>
            <p className="font-serif text-xl font-semibold text-[#241811] mt-3">
              No sample sales in {selectedCategory}
            </p>
            <p className="text-xs text-[#241811]/65 mt-1 max-w-sm">
              None of the non-cancelled sample order tickets include dishes from
              this category.
            </p>
            <button
              type="button"
              onClick={onResetCategory}
              className="mt-4 px-4 py-2 rounded-xl bg-[#241811] text-[#F5F0E5] text-xs font-semibold hover:bg-[#D99A32] hover:text-[#241811] transition-colors"
            >
              Show All Categories
            </button>
          </div>
        ) : (
          <div className="h-72 w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={categoryRevenue}
                layout="vertical"
                margin={{ top: 4, right: 20, left: 10, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#A3937D"
                  strokeOpacity={0.22}
                  horizontal={false}
                />
                <XAxis
                  type="number"
                  tickFormatter={(value: number) => `₹${value}`}
                  tick={{ fill: "#A3937D", fontSize: 11 }}
                  axisLine={{ stroke: "#A3937D", strokeOpacity: 0.3 }}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="category"
                  width={95}
                  tick={{ fill: "#241811", fontSize: 12, fontWeight: 500 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: "#F5F0E5", opacity: 0.65 }}
                  content={<CustomCategoryTooltip />}
                />
                <Bar
                  dataKey="revenue"
                  radius={[0, 8, 8, 0]}
                  barSize={24}
                  fill="#D99A32"
                >
                  {categoryRevenue.map((entry, idx) => (
                    <Cell
                      key={entry.category}
                      fill={idx === 0 ? "#D99A32" : "#241811"}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Orders by Status Chart */}
      <div className="xl:col-span-5 bg-[#FAF7F0] rounded-2xl border border-[#A3937D]/25 shadow-sm p-5 sm:p-6 min-w-0 flex flex-col justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#A3937D]">
            Sample Order Queue Snapshot
          </p>
          <h3 className="font-serif text-2xl font-semibold text-[#241811] mt-0.5">
            Orders by Status
          </h3>
          <p className="text-xs text-[#241811]/65 mt-1 tabular-nums">
            Distribution across {totalSampleOrders} sample session orders
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2 items-center gap-4 mt-4">
          <div className="h-56 w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={orderStatuses}
                  dataKey="count"
                  nameKey="status"
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={82}
                  paddingAngle={3}
                  stroke="#FAF7F0"
                  strokeWidth={2}
                >
                  {orderStatuses.map((entry) => (
                    <Cell
                      key={entry.status}
                      fill={STATUS_COLORS[entry.status]}
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomStatusTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2.5 min-w-0">
            {orderStatuses.map((entry) => (
              <div
                key={entry.status}
                className="flex items-center justify-between gap-3 rounded-xl bg-[#F5F0E5]/75 border border-[#A3937D]/20 px-3 py-2 text-xs"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: STATUS_COLORS[entry.status] }}
                    aria-hidden="true"
                  />
                  <span className="font-semibold text-[#241811] truncate">
                    {entry.status}
                  </span>
                </div>

                <span className="font-semibold text-[#241811] tabular-nums shrink-0">
                  {entry.count}{" "}
                  <span className="text-[#A3937D] font-normal">
                    ({entry.sharePercent}%)
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CategoryAndStatusCharts;
