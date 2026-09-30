import { ArrowUpRight } from "lucide-react";
import ExtendedButton from "@/components/extended-components/extended-button";
import { liveOrders, type OrderStatus } from "../data";

const avatarTone: Record<string, string> = {
  indigo: "bg-indigo-100 text-primary",
  blue: "bg-blue-100 text-blue",
  violet: "bg-violet-100 text-purple",
  rose: "bg-rose-100 text-destructive",
  teal: "bg-teal-100 text-teal-600",
  amber: "bg-amber-100 text-yellow",
};

const statusTone: Record<OrderStatus, string> = {
  Delivered: "bg-success1 text-success",
  Processing: "bg-yellow1 text-yellow",
  Shipped: "bg-purple1 text-purple",
  Cancelled: "bg-destructive1 text-destructive",
};

const LiveOrders = () => {
  return (
    <div className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-medium text-tertiary-100">Live Orders</h3>
          <p className="text-xs text-tertiary-300">Real-time activity</p>
        </div>
        <span className="flex items-center gap-1.5 rounded-md border border-gray-200 px-2 py-1 text-[11px] font-medium text-tertiary-200">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-destructive" />
          LIVE
        </span>
      </div>

      <div className="mt-4 flex-1 space-y-4">
        {liveOrders.map((order, index) => (
          <div key={index} className="flex items-center gap-3">
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${avatarTone[order.tone]}`}
            >
              {order.initials}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm text-tertiary-100">
                {order.name}
              </p>
              <p className="truncate text-xs text-tertiary-300">
                {order.product}
              </p>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-sm font-medium text-tertiary-100">
                {order.amount}
              </p>
              <span
                className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-medium ${statusTone[order.status]}`}
              >
                {order.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      <ExtendedButton
        text="View all orders"
        variantType="soft"
        icon={<ArrowUpRight className="h-3.5 w-3.5 rotate-45" />}
        iconPosition="right"
        radius="medium"
        className="mt-5 w-full"
      />
    </div>
  );
};

export default LiveOrders;
