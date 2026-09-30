const CustomerStatusBadge = ({ status }: { status: "active" | "blocked" }) => {
  return (
    <span
      className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
        status === "active"
          ? "bg-success1 text-success"
          : "bg-destructive/10 text-destructive"
      }`}
    >
      {status}
    </span>
  )
}

export default CustomerStatusBadge