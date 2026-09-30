const STATUS_STYLES: Record<string, string> = {
  safe: "bg-[#EEF8FF] text-[#3B82F6]",
  "expiring soon": "bg-[#FFF4E5] text-[#F97316]",
  critical: "bg-[#FFF1F0] text-[#FF4D4F]",
  expired: "bg-[#FFF1F5] text-[#FF4D4F]",
}

const StatusBadge = ({ status }: { status: string }) => {
  return (
    <span
      className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${STATUS_STYLES[status]}`}
    >
      {status}
    </span>
  )
}

export default StatusBadge