import type { ReactNode } from "react"
import { IdCard, ShieldCheck } from "lucide-react"
import { InputField } from "@/components/extended-components/extended-input"
import InputSelect from "@/components/extended-components/input-select"
import { InputUploadImage } from "@/components/extended-components/input-upload-image"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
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
              name="businessEmail"
              label="Business Email"
              placeholder="demovendor@email.com"
            />
            <InputField<VendorFormSchemaType>
              name="businessPhone"
              label="Business Phone"
              placeholder="9876245367"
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
              name="address"
              label="Address"
              placeholder="e.g. Naxal, Nepal"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <InputField<VendorFormSchemaType>
              name="businessRegistrationNumber"
              label="Business Registration Number"
              placeholder="Business Registration Number"
            />
            <InputField<VendorFormSchemaType>
              name="panNumber"
              label="PAN Number"
              placeholder="PAN Number"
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
            <Tabs defaultValue="business">
              <TabsList>
                <TabsTrigger value="business">Business</TabsTrigger>
                {/* <TabsTrigger value="company">Company</TabsTrigger> */}
              </TabsList>
              <TabsContent value="business" />
            </Tabs>
          </div>
          <div>
            <p className="mb-1.5 text-sm font-normal text-tertiary-100">
              Business Logo <span className="text-destructive">*</span>
            </p>
            <InputUploadImage<VendorFormSchemaType> name="logo" />
          </div>

          <div>
            <p className="mb-1.5 text-sm font-normal text-tertiary-100">
              Registration Certificate{" "}
              <span className="text-destructive">*</span>
            </p>
            <InputUploadImage<VendorFormSchemaType> name="documents.registrationCertificate" />
          </div>

          <div>
            <p className="mb-1.5 text-sm font-normal text-tertiary-100">
              PAN Card <span className="text-destructive">*</span>
            </p>
            <InputUploadImage<VendorFormSchemaType> name="documents.panCard" />
          </div>

          {/* <div>
            <p className="mb-1.5 text-sm font-normal text-tertiary-100">
              Tax Identification Number (TIN)
            </p>
            <p className="mb-1.5 text-xs text-tertiary-300">
              TIN Document <span className="text-destructive">*</span>
            </p>
            <InputDocument<VendorFormSchemaType> name="tinDocument" />
          </div> */}
        </div>
      </FormSection>

      {/* <FormSection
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
      </FormSection> */}
    </div>
  )
}
