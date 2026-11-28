import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type {
  AnalyticsTimeframe,
  PeakPeriodMetric,
} from "../../types/analytics";

interface PeakHoursChartProps {
  data: PeakPeriodMetric[];
  timeframe: AnalyticsTimeframe;
}

interface TooltipPayloadEntry {
  payload?: PeakPeriodMetric;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadEntry[];
}

function CustomPeakTooltip({ active, payload }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0 || !payload[0]?.payload) {
    return null;
  }

  const slot = payload[0].payload;

  return (
    <div className="rounded-xl bg-[#241811] text-[#F5F0E5] border border-[#D99A32]/40 px-3.5 py-2.5 shadow-lg text-xs space-y-1">
      <p className="font-semibold text-[#D99A32]">{slot.window}</p>
      <p className="tabular-nums">
        Simulated Orders: <span className="font-semibold">{slot.orders}</span>
      </p>
      <p className="tabular-nums text-[#F5F0E5]/80">
        Service Share: <span className="font-semibold">{slot.sharePercent}%</span>
      </p>
    </div>
  );
}

function PeakHoursChart({ data, timeframe }: PeakHoursChartProps) {
  const maxOrders = data.reduce((max, d) => Math.max(max, d.orders), 0);
  const peakWindow = data.find((d) => d.orders === maxOrders);

  return (
    <div className="bg-[#FAF7F0] rounded-2xl border border-[#A3937D]/25 shadow-sm p-5 sm:p-6 min-w-0 flex flex-col justify-between">
      <div className="mb-5">
        <p className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#A3937D]">
          Simulated Service Windows · {timeframe}
        </p>
        <h3 className="font-serif text-2xl font-semibold text-[#241811] mt-0.5">
          Peak Ordering Periods
        </h3>
        {peakWindow && (
          <p className="text-xs text-[#241811]/65 mt-1 tabular-nums">
            Busiest window:{" "}
            <span className="font-semibold text-[#241811]">
              {peakWindow.window}
            </span>{" "}
            ({peakWindow.sharePercent}% of period orders)
          </p>
        )}
      </div>

      <div className="h-72 sm:h-80 w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 8, right: 8, left: -12, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#A3937D"
              strokeOpacity={0.22}
              vertical={false}
            />
            <XAxis
              dataKey="shortLabel"
              tick={{ fill: "#241811", fontSize: 11 }}
              axisLine={{ stroke: "#A3937D", strokeOpacity: 0.3 }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "#A3937D", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              cursor={{ fill: "#F5F0E5", opacity: 0.6 }}
              content={<CustomPeakTooltip />}
            />
            <Bar dataKey="orders" radius={[8, 8, 0, 0]} maxBarSize={44}>
              {data.map((entry) => (
                <Cell
                  key={entry.window}
                  fill={entry.orders === maxOrders ? "#D99A32" : "#241811"}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-3 pt-3 border-t border-[#A3937D]/20 flex flex-wrap items-center justify-between gap-2 text-xs text-[#241811]/75">
        <span className="inline-flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-xs bg-[#D99A32]" />
          <span>Peak Service Slot</span>
        </span>
        <span className="text-[#A3937D]">Simulated hourly distribution</span>
      </div>
    </div>
  );
}

export default PeakHoursChart;
