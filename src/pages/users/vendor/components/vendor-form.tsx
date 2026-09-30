import type { ReactNode } from "react"
import { useFormContext } from "react-hook-form"
import { IdCard, Landmark, ShieldCheck } from "lucide-react"
import { InputField } from "@/components/extended-components/extended-input"
import InputSelect from "@/components/extended-components/input-select"
import { InputDocument } from "@/components/extended-components/input-document"
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs"
import { VENDOR_CATEGORY_OPTIONS } from "../constant"
import type { VendorFormSchemaType } from "../schema"

const FormSection = ({
  icon,
  title,
  subtitle,
  required,
  children,
}: {
  icon: ReactNode
  title: string
  subtitle: string
  required?: boolean
  children: ReactNode
}) => (
  <div className="rounded-2xl bg-white p-6 shadow-sm">
    <div className="mb-5 flex items-center gap-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-500">
        {icon}
      </span>
      <div>
        <div className="flex items-center gap-2">
          <p className="text-sm font-semibold text-tertiary-100">{title}</p>
          {required && (
            <span className="rounded-full bg-primary-50 px-2 py-0.5 text-[10px] font-medium text-primary-500">
              Required
            </span>
          )}
        </div>
        <p className="text-xs text-tertiary-300">{subtitle}</p>
      </div>
    </div>
    <div className="border-t border-tertiary-75 pt-5">{children}</div>
  </div>
)

export const VendorForm = () => {
  const form = useFormContext<VendorFormSchemaType>()
  const documentType = form.watch("documentType")

  return (
    <div className="space-y-5">
      <FormSection
        icon={<IdCard className="h-4 w-4" />}
        title="Basic Information"
        subtitle="Core business details and categorization"
        required
      >
        <div className="space-y-5">
          <InputField<VendorFormSchemaType>
            name="businessName"
            label="Business Name"
            placeholder="Business Name"
          />

          <div className="grid grid-cols-2 gap-4">
            <InputField<VendorFormSchemaType>
              name="email"
              label="Email"
              placeholder="Email"
            />
            <InputField<VendorFormSchemaType>
              name="phoneNo"
              label="Phone No."
              placeholder="Phone No."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <InputSelect<VendorFormSchemaType>
              name="category"
              title="Category"
              placeholder="Select category"
              options={VENDOR_CATEGORY_OPTIONS}
            />
            <InputField<VendorFormSchemaType>
              name="location"
              label="Location"
              placeholder="e.g. Kathmandu"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <InputField<VendorFormSchemaType>
              name="businessRegistrationNo"
              label="Business Registration no."
              placeholder="Business Registration no."
            />
            <InputField<VendorFormSchemaType>
              name="permanentAccountNo"
              label="Permanent Account No."
              placeholder="Permanent Account No."
            />
          </div>
        </div>
      </FormSection>

      <FormSection
        icon={<ShieldCheck className="h-4 w-4" />}
        title="Upload Business Document"
        subtitle="Verification documents for compliance"
      >
        <div className="space-y-5">
          <div>
            <p className="mb-2 text-sm font-normal text-tertiary-100">
              Upload Business Documents
            </p>
            <Tabs
              value={documentType}
              onValueChange={(value) =>
                form.setValue(
                  "documentType",
                  value as VendorFormSchemaType["documentType"]
                )
              }
            >
              <TabsList>
                <TabsTrigger value="business">Business</TabsTrigger>
                <TabsTrigger value="company">Company</TabsTrigger>
              </TabsList>
              <TabsContent value={documentType} />
            </Tabs>
          </div>

          <div>
            <p className="mb-1.5 text-sm font-normal text-tertiary-100">
              Business Registration Document{" "}
              <span className="text-destructive">*</span>
            </p>
            <InputDocument<VendorFormSchemaType>
              name="businessRegistrationDocument"
            />
          </div>

          <div>
            <p className="mb-1.5 text-sm font-normal text-tertiary-100">
              PAN/VAT document
            </p>
            <p className="mb-1.5 text-xs text-tertiary-300">
              PAN/VAT Document <span className="text-destructive">*</span>
            </p>
            <InputDocument<VendorFormSchemaType> name="panVatDocument" />
          </div>

          <div>
            <p className="mb-1.5 text-sm font-normal text-tertiary-100">
              Tax Identification Number (TIN)
            </p>
            <p className="mb-1.5 text-xs text-tertiary-300">
              TIN Document <span className="text-destructive">*</span>
            </p>
            <InputDocument<VendorFormSchemaType> name="tinDocument" />
          </div>
        </div>
      </FormSection>

      <FormSection
        icon={<Landmark className="h-4 w-4" />}
        title="Bank Verification Info"
        subtitle="Bank account details for settlements"
      >
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <InputField<VendorFormSchemaType>
              name="bank"
              label="Bank"
              placeholder="Bank"
            />
            <InputField<VendorFormSchemaType>
              name="accountName"
              label="Account Name"
              placeholder="Account Name"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <InputField<VendorFormSchemaType>
              name="accountNumber"
              label="Account Number"
              placeholder="Account Number"
            />
            <InputField<VendorFormSchemaType>
              name="bankBranch"
              label="Bank Branch"
              placeholder="Bank Branch"
            />
          </div>
        </div>
      </FormSection>
    </div>
  )
}
