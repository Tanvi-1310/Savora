import { useState } from "react";
import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type {
  AnalyticsTimeframe,
  DailyPerformancePoint,
} from "../../types/analytics";

interface RevenueTrendChartProps {
  data: DailyPerformancePoint[];
  timeframe: AnalyticsTimeframe;
}

interface TooltipPayloadEntry {
  payload?: DailyPerformancePoint;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadEntry[];
}

function CustomRevenueTooltip({ active, payload }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0 || !payload[0]?.payload) {
    return null;
  }

  const point = payload[0].payload;

  return (
    <div className="rounded-xl bg-[#241811] text-[#F5F0E5] border border-[#D99A32]/40 px-3.5 py-2.5 shadow-lg text-xs space-y-1">
      <p className="font-semibold text-[#D99A32] tabular-nums">{point.label}</p>
      <p className="flex items-center justify-between gap-4">
        <span className="text-[#F5F0E5]/75">Revenue:</span>
        <span className="font-semibold tabular-nums">
          ₹{point.revenue.toLocaleString("en-IN")}
        </span>
      </p>
      <p className="flex items-center justify-between gap-4">
        <span className="text-[#F5F0E5]/75">Total Orders:</span>
        <span className="font-semibold tabular-nums">{point.totalOrders}</span>
      </p>
      <p className="flex items-center justify-between gap-4">
        <span className="text-[#F5F0E5]/75">Completed:</span>
        <span className="font-semibold tabular-nums">
          {point.completedOrders}
        </span>
      </p>
    </div>
  );
}

function formatAxisCurrency(value: number): string {
  if (value >= 1000) {
    return `₹${Math.round(value / 1000)}k`;
  }
  return `₹${value}`;
}

function RevenueTrendChart({ data, timeframe }: RevenueTrendChartProps) {
  const [showOrderOverlay, setShowOrderOverlay] = useState(true);

  const periodRevenue = data.reduce((sum, item) => sum + item.revenue, 0);
  const periodOrders = data.reduce((sum, item) => sum + item.totalOrders, 0);

  const xAxisInterval =
    timeframe === "7D" ? 0 : timeframe === "30D" ? 4 : 13;

  return (
    <div className="bg-[#FAF7F0] rounded-2xl border border-[#A3937D]/25 shadow-sm p-5 sm:p-6 min-w-0">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-5">
        <div className="min-w-0">
          <p className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#A3937D]">
            Simulated Historical Series · {timeframe}
          </p>
          <h3 className="font-serif text-2xl font-semibold text-[#241811] mt-0.5">
            Revenue &amp; Order Volume
          </h3>
          <p className="text-xs text-[#241811]/65 mt-1 tabular-nums">
            Period total: ₹{periodRevenue.toLocaleString("en-IN")} across{" "}
            {periodOrders.toLocaleString("en-IN")} orders
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowOrderOverlay((prev) => !prev)}
          aria-pressed={showOrderOverlay}
          className={`self-start inline-flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-semibold border transition-colors shrink-0 ${
            showOrderOverlay
              ? "bg-[#241811] text-[#F5F0E5] border-[#241811]"
              : "bg-[#F5F0E5] text-[#241811]/80 border-[#A3937D]/35 hover:border-[#D99A32]"
          }`}
        >
          <span
            className={`w-2 h-2 rounded-full ${
              showOrderOverlay ? "bg-[#D99A32]" : "bg-[#A3937D]"
            }`}
            aria-hidden="true"
          />
          <span>Order Line: {showOrderOverlay ? "On" : "Off"}</span>
        </button>
      </div>

      <div className="h-72 sm:h-80 w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={data}
            margin={{ top: 8, right: showOrderOverlay ? 8 : 12, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient
                id="savoraRevenueGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="5%" stopColor="#D99A32" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#D99A32" stopOpacity={0.02} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#A3937D"
              strokeOpacity={0.22}
              vertical={false}
            />

            <XAxis
              dataKey="label"
              interval={xAxisInterval}
              tick={{ fill: "#A3937D", fontSize: 11 }}
              axisLine={{ stroke: "#A3937D", strokeOpacity: 0.3 }}
              tickLine={false}
            />

            <YAxis
              yAxisId="revenue"
              tickFormatter={formatAxisCurrency}
              tick={{ fill: "#A3937D", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              width={52}
            />

            {showOrderOverlay && (
              <YAxis
                yAxisId="orders"
                orientation="right"
                tick={{ fill: "#241811", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                width={34}
              />
            )}

            <Tooltip content={<CustomRevenueTooltip />} />

            <Area
              yAxisId="revenue"
              type="monotone"
              dataKey="revenue"
              name="Revenue"
              stroke="#D99A32"
              strokeWidth={2.5}
              fill="url(#savoraRevenueGradient)"
              activeDot={{ r: 5, fill: "#D99A32", stroke: "#241811", strokeWidth: 2 }}
            />

            {showOrderOverlay && (
              <Line
                yAxisId="orders"
                type="monotone"
                dataKey="totalOrders"
                name="Total Orders"
                stroke="#241811"
                strokeWidth={2}
                dot={timeframe === "7D" ? { r: 3, fill: "#241811" } : false}
                activeDot={{ r: 4, fill: "#241811", stroke: "#FAF7F0", strokeWidth: 2 }}
              />
            )}
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Compact Legend */}
      <div className="mt-3 pt-3 border-t border-[#A3937D]/20 flex flex-wrap items-center gap-5 text-xs text-[#241811]/75">
        <span className="inline-flex items-center gap-2">
          <span className="w-3 h-0.5 bg-[#D99A32] rounded-full" />
          <span>Daily Revenue (₹)</span>
        </span>
        {showOrderOverlay && (
          <span className="inline-flex items-center gap-2">
            <span className="w-3 h-0.5 bg-[#241811] rounded-full" />
            <span>Total Orders</span>
          </span>
        )}
      </div>
    </div>
  );
}

export default RevenueTrendChart;
