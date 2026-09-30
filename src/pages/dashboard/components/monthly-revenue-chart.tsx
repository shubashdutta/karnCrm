import { useState } from "react";
import { monthlyRevenue } from "../data";
import { buildSmoothPath, scale } from "../utils";

const RANGE_OPTIONS = ["3M", "6M", "12M"] as const;
type Range = (typeof RANGE_OPTIONS)[number];

const rangeToMonths: Record<Range, number> = { "3M": 3, "6M": 6, "12M": 12 };

const CHART_WIDTH = 720;
const CHART_HEIGHT = 220;
const Y_TICKS = [0, 30, 60, 90, 120];

const MonthlyRevenueChart = () => {
  const [range, setRange] = useState<Range>("12M");

  const data = monthlyRevenue.slice(-rangeToMonths[range]);
  const maxY = Y_TICKS[Y_TICKS.length - 1];

  const toPoint = (value: number, index: number) => ({
    x: scale(index, 0, data.length - 1, 0, CHART_WIDTH),
    y: scale(value, 0, maxY, CHART_HEIGHT, 0),
  });

  const revenuePoints = data.map((d, i) => toPoint(d.revenue, i));
  const targetPoints = data.map((d, i) => toPoint(d.target, i));

  const revenuePath = buildSmoothPath(revenuePoints);
  const targetPath = buildSmoothPath(targetPoints);
  const areaPath = `${revenuePath} L ${CHART_WIDTH} ${CHART_HEIGHT} L 0 ${CHART_HEIGHT} Z`;

  return (
    <div className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-medium text-tertiary-100">Monthly Revenue</h3>
          <p className="text-xs text-tertiary-300">
            Revenue vs target across fiscal year
          </p>
        </div>
        <div className="flex items-center gap-1 rounded-lg bg-gray-100 p-1">
          {RANGE_OPTIONS.map((option) => (
            <button
              key={option}
              onClick={() => setRange(option)}
              className={`cursor-pointer rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                range === option
                  ? "bg-primary text-white"
                  : "text-tertiary-300 hover:text-tertiary-100"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-8">
        <div>
          <p className="text-xs text-tertiary-300">Annual Total</p>
          <p className="mt-0.5 font-semibold text-primary">NPR 806.2K</p>
        </div>
        <div>
          <p className="text-xs text-tertiary-300">vs Target</p>
          <p className="mt-0.5 font-semibold text-success">+14.2%</p>
        </div>
        <div>
          <p className="text-xs text-tertiary-300">Monthly Avg</p>
          <p className="mt-0.5 font-semibold text-tertiary-100">NPR 67.2K</p>
        </div>
      </div>

      <div className="mt-4 flex flex-1 gap-2">
        <div className="flex flex-col justify-between py-1 text-xs text-tertiary-300">
          {[...Y_TICKS].reverse().map((tick) => (
            <span key={tick}>${tick}K</span>
          ))}
        </div>

        <div className="min-w-0 flex-1">
          <svg
            viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
            className="h-48 w-full overflow-visible"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="revenue-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#307902" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#307902" stopOpacity="0" />
              </linearGradient>
            </defs>

            {Y_TICKS.map((tick) => (
              <line
                key={tick}
                x1={0}
                x2={CHART_WIDTH}
                y1={scale(tick, 0, maxY, CHART_HEIGHT, 0)}
                y2={scale(tick, 0, maxY, CHART_HEIGHT, 0)}
                stroke="#EEF0F4"
                strokeWidth={1}
              />
            ))}

            <path d={areaPath} fill="url(#revenue-fill)" stroke="none" />
            <path
              d={targetPath}
              fill="none"
              stroke="#307902"
              strokeWidth={2}
              strokeDasharray="5 5"
            />
            <path
              d={revenuePath}
              fill="none"
              stroke="#5b3df5"
              strokeWidth={2.5}
              strokeLinecap="round"
            />
          </svg>

          <div className="mt-2 flex justify-between text-[11px] text-tertiary-300">
            {data.map((d) => (
              <span key={d.month}>{d.month}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-5 text-xs text-tertiary-300">
        <span className="flex items-center gap-1.5">
          <span className="h-0.5 w-4 rounded-full bg-primary" />
          Revenue
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-0.5 w-4 rounded-full border-t-2 border-dashed border-gray-400" />
          Target
        </span>
      </div>
    </div>
  )
};

export default MonthlyRevenueChart;
