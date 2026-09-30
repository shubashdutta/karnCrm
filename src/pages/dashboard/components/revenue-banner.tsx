import {
  ArrowUpRight,
  ArrowDownRight,
  ShoppingCart,
  Users,
  TrendingUp,
  Zap,
} from "lucide-react";
import { statCards, revenueSparkline } from "../data";
import Sparkline from "./sparkline";

const statIcons: Record<string, React.ElementType> = {
  Orders: ShoppingCart,
  "New Customers": Users,
  "Avg Order Value": TrendingUp,
  "Conversion Rate": Zap,
};

const RevenueBanner = () => {
  return (
    <div className="rounded-3xl bg-primary-500  shadow-[] p-6 text-white sm:p-8">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm text-white/70">
            Total Revenue &middot; December 2025
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              NPR 108.4K
            </h2>
            <span className="flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white">
              <ArrowUpRight className="h-3.5 w-3.5" />
              18.2% vs last month
            </span>
          </div>
          <p className="mt-2 text-sm text-white/70">
            NPR 806.2K annual &middot; 14.2% above target &middot; 12-month
            high
          </p>
        </div>

        <div className="h-24 w-full sm:w-65">
          <Sparkline data={revenueSparkline} />
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-6 border-t border-white/15 pt-6 sm:grid-cols-4">
        {statCards.map((stat) => {
          const Icon = statIcons[stat.label];
          return (
          <div key={stat.label}>
            <p className="flex items-center gap-1.5 text-sm text-white/70">
              <Icon className="h-3.5 w-3.5" />
              {stat.label}
            </p>
            <p className="mt-1 text-2xl font-semibold">{stat.value}</p>
            <span
              className={`mt-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${
                stat.trend === "up"
                  ? "bg-emerald-400/20 text-emerald-300"
                  : "bg-rose-400/20 text-rose-300"
              }`}
            >
              {stat.trend === "up" ? (
                <ArrowUpRight className="h-3 w-3" />
              ) : (
                <ArrowDownRight className="h-3 w-3" />
              )}
              {stat.change}
            </span>
          </div>
          );
        })}
      </div>
    </div>
  );
};

export default RevenueBanner;
