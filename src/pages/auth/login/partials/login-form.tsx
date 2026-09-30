import useLogin from "../hooks/use-login"
import { Form } from "@/components/ui/form"
import AuthLayout from "../../layout/auth-layout"
import { InputField } from "@/components/extended-components/extended-input"
import ExtendedButton from "@/components/extended-components/extended-button"
import { PATH } from "@/constant/path"
import { useNavigate } from "react-router-dom"

const LoginForm = () => {
  const navigate = useNavigate()
  const { onSubmit, form, isPending } = useLogin()

  return (
    <AuthLayout>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex w-[440px] flex-col space-y-4"
        >
          <div className="mt-4 flex w-full flex-col gap-4 rounded-lg p-6 shadow">
            <InputField
              name="email"
              placeholder="Enter mobile number or email "
              type="email"
              label="Mobile Number or Email"
            />
            <InputField
              name="password"
              placeholder="Enter your password"
              type="password"
              label="Password"
              isPassword
            />

            <p
              onClick={() => navigate(PATH.auth.forgotPassword)}
              className="cursor-pointer text-right text-sm font-light text-tertiary-400"
            >
              Forgot Password?
            </p>

            <ExtendedButton
              type="submit"
              className="mt-5 w-full"
              isLoading={isPending}
              text={isPending ? "Logging in..." : "Login"}
              disabled={isPending}
            />
          </div>
        </form>
      </Form>
    </AuthLayout>
  )
}

export default LoginForm
