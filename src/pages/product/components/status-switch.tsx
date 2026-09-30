import { useEffect, useState } from "react"
import { Switch } from "@/components/ui/switch"
import ConfirmationModal from "@/components/shared/confirmation-modal"
import useDisclosure from "@/hooks/use-disclosure"
import useChangeProductStatus from "../hooks/use-change-product-status"
import type { ProductStatusField } from "../type"

const FIELD_LABELS: Record<ProductStatusField, string> = {
  isPublished: "Published",
  isFeatured: "Featured",
  isTodaysDeal: "Today's Deal",
}

const StatusSwitch = ({
  id,
  field,
  checked,
}: {
  id: string
  field: ProductStatusField
  checked: boolean
}) => {
  const [value, setValue] = useState(checked)
  const [pendingValue, setPendingValue] = useState<boolean | null>(null)
  const { isOpen, open, close } = useDisclosure()

  const { handleStatusChange, isPending } = useChangeProductStatus({
    onSuccess: () => {
      if (pendingValue !== null) setValue(pendingValue)
      setPendingValue(null)
      close()
    },
  })

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setValue(checked)
  }, [checked])

  const label = FIELD_LABELS[field]
  const action = pendingValue ? "enable" : "disable"

  const handleClose = () => {
    if (isPending) return
    setPendingValue(null)
    close()
  }

  return (
    <>
      <Switch
        checked={value}
        onCheckedChange={(next) => {
          setPendingValue(next)
          open()
        }}
      />

      <ConfirmationModal
        open={isOpen}
        onClose={handleClose}
        onReject={() => setPendingValue(null)}
        title={`${pendingValue ? "Enable" : "Disable"} ${label}`}
        description={`Are you sure you want to ${action} "${label}" for this product?`}
        confirmText="Confirm"
        loading={isPending}
        onConfirm={() => {
          if (pendingValue === null) return
          handleStatusChange({ id, field, value: pendingValue })
        }}
      />
    </>
  )
}

export default StatusSwitch
