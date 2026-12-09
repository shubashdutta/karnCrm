import { AuthLogo } from "@/assets/images"

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex h-screen gap-2 overflow-hidden bg-[#F7F9FC]">
      <div className="flex w-3/5 flex-col items-center justify-center gap-10 overflow-y-auto bg-white">
        {/* <img src={AuthLogo} alt="Karnali Mart" className="h-24 w-auto" /> */}
        {children}
      </div>
      <div className="relative flex w-2/5 items-center justify-center bg-[#FD990A9E]">
        <span className="text-3xl font-bold text-primary-500">
          Karnali <span className="text-black">Mart</span>
        </span>
      </div>
    </div>
  )
}

export default AuthLayout
