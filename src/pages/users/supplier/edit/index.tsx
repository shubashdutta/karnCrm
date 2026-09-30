// eslint-disable-next-line @typescript-eslint/ban-ts-comment
//@ts-nocheck
import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { useForm, type Resolver } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2 } from "lucide-react"
import { PATH } from "@/constant/path"
import SupplierWizard from "../components/supplier-wizard"
import {
  SUPPLIER_STEP_FIELDS,
  SupplierFormSchema,
  type SupplierFormSchemaType,
} from "../schema"
import { SUPPLIER_FORM_DEFAULT_VALUES } from "../constant"
import useEditSupplier from "../hooks/use-edit-supplier"
import useGetSupplierDetail from "../hooks/use-get-supplier-detail"

const EditSupplier = () => {
  const navigate = useNavigate()
  const { id = "" } = useParams<{ id: string }>()
  const [currentStep, setCurrentStep] = useState(1)

  const form = useForm<SupplierFormSchemaType>({
    resolver: zodResolver(
      SupplierFormSchema
    ) as Resolver<SupplierFormSchemaType>,
    defaultValues: SUPPLIER_FORM_DEFAULT_VALUES,
  })

  const { data: supplier, isLoading } = useGetSupplierDetail(id)

  useEffect(() => {
    if (!supplier) return
    form.reset({
      companyName: supplier.companyName,
      businessRegistrationNumber: supplier.businessRegistrationNumber,
      contactPerson: supplier.contactPerson,
      designation: supplier.designation,
      phoneNumber: supplier.phoneNo,
      telephoneNumber: supplier.telephoneNumber,
      email: supplier.email,
      website: supplier.website,
      businessLogo: supplier.businessLogo ?? undefined,
      businessDocuments: supplier.businessDocuments ?? [],
      categories: supplier.categories ?? [],
      brands: supplier.brands ?? [],
      preferredCurrency: supplier.preferredCurrency,
      paymentTerms: supplier.paymentTerms,
      averageDeliveryTime: supplier.averageDeliveryTime,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [supplier])

  const goToList = () => navigate(PATH.users.suppliers)
  const { editSupplier, isPending } = useEditSupplier(id, goToList)

  const handleNext = async () => {
    if (currentStep === 3) {
      const isValid = await form.trigger()
      if (!isValid) return
      editSupplier(form.getValues())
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
    editSupplier(form.getValues())
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-6 w-6 animate-spin text-primary-500" />
      </div>
    )
  }

  return (
    <SupplierWizard
      title="Edit Supplier"
      form={form}
      currentStep={currentStep}
      onNext={handleNext}
      onPrevious={handlePrevious}
      onSaveDraft={handleSaveDraft}
      isSubmitting={isPending}
      completeLabel="Save Changes"
    />
  )
}

export default EditSupplier
