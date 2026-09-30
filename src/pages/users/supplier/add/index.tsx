import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useForm, type Resolver } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { PATH } from "@/constant/path"
import SupplierWizard from "../components/supplier-wizard"
import {
  SUPPLIER_STEP_FIELDS,
  SupplierFormSchema,
  type SupplierFormSchemaType,
} from "../schema"
import { SUPPLIER_FORM_DEFAULT_VALUES } from "../constant"
import useAddSupplier from "../hooks/use-add-supplier"

const AddSupplier = () => {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(1)

  const form = useForm<SupplierFormSchemaType>({
    resolver:zodResolver(SupplierFormSchema) as Resolver<SupplierFormSchemaType>,
    defaultValues: SUPPLIER_FORM_DEFAULT_VALUES,
  })

  const goToList = () => navigate(PATH.users.suppliers)
  const { addSupplier, isPending } = useAddSupplier(goToList)

  const handleNext = async () => {
    if (currentStep === 3) {
      const isValid = await form.trigger()
      if (!isValid) return
      addSupplier(form.getValues())
      return
    }

    const fields = SUPPLIER_STEP_FIELDS[currentStep as 1 | 2]
    const isValid = await form.trigger(fields)
    if (!isValid) return
    setCurrentStep((step) => step + 1)
  }

  const handlePrevious = () => {
    if (currentStep === 1) {
      goToList()
      return
    }
    setCurrentStep((step) => step - 1)
  }

  const handleSaveDraft = () => {
    addSupplier(form.getValues())
  }

  return (
    <SupplierWizard
      title="Add Suppliers"
      form={form}
      currentStep={currentStep}
      onNext={handleNext}
      onPrevious={handlePrevious}
      onSaveDraft={handleSaveDraft}
      isSubmitting={isPending}
      completeLabel="Complete"
    />
  )
}

export default AddSupplier
