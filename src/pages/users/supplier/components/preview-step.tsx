import BasicInfoStep from "./basic-info-step"
import BusinessInfoStep from "./business-info-step"

const PreviewStep = () => {
  return (
    <div className="space-y-5">
      <div className="pointer-events-none">
        <BasicInfoStep />
      </div>
      <div className="pointer-events-none">
        <BusinessInfoStep />
      </div>
    </div>
  )
}

export default PreviewStep
