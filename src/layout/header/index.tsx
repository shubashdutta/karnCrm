import { useEffect, useState, useCallback } from "react"
import { Logo } from "@/assets/images"
import { FiMinimize, FiMaximize } from "react-icons/fi"
import { Bell, ChevronRight, LogOut } from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useNavigate } from "react-router-dom"
import { Separator } from "@/components/ui/separator"
import useLogout from "./hooks/use-logout"

interface HeaderProps {
  sidebarExpanded: boolean
  onToggleSidebar: () => void
}

const Header = ({ sidebarExpanded, onToggleSidebar }: HeaderProps) => {
  const { logout, isPending } = useLogout()
  const [isFullscreen, setIsFullscreen] = useState(
    Boolean(document.fullscreenElement)
  )

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen()
      } else {
        await document.exitFullscreen()
      }
    } catch (err) {
      console.error("Fullscreen failed", err)
    }
  }, [])

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement))
    }
    document.addEventListener("fullscreenchange", handleFullscreenChange)
    return () =>
      document.removeEventListener("fullscreenchange", handleFullscreenChange)
  }, [])

  return (
    <header className="sticky top-0 left-0 z-40 h-24 w-full bg-white">
      <div className="flex h-full items-center justify-between pr-8 pl-10">
        {/* Left */}
        <div className="flex items-center gap-3">
          <span className="text-xl font-bold text-primary-500">
            Karnali <span className="text-black">Mart</span>
          </span>
          <button
            onClick={onToggleSidebar}
            aria-label="Toggle sidebar"
            className="flex h-6 w-6 items-center justify-center rounded-full text-tertiary-300 transition-colors hover:bg-muted hover:text-tertiary-100"
          >
            <ChevronRight
              className={`h-4 w-4 transition-transform duration-300 ${sidebarExpanded ? "rotate-180" : ""}`}
            />
          </button>
        </div>

        {/* Right */}
        <div className="flex items-center gap-5">
          <button
            onClick={toggleFullscreen}
            className="flex items-center justify-center"
            aria-label="Toggle fullscreen"
          >
            {isFullscreen ? (
              <FiMinimize className="h-4 w-4 cursor-pointer" />
            ) : (
              <FiMaximize className="h-4 w-4 cursor-pointer" />
            )}
          </button>

          <button
            aria-label="Notifications"
            className="relative flex items-center justify-center"
          >
            <Bell className="h-5 w-5 cursor-pointer text-tertiary-300" />
            <span className="absolute -top-2 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-medium text-white">
              99+
            </span>
          </button>

          <DropdownMenu>
            <DropdownMenuTrigger className="flex cursor-pointer items-center gap-2 rounded-full bg-muted/60 p-1.5 pr-2 outline-none">
              <Avatar>
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="end"
              sideOffset={10}
              className="mt-4 w-71 rounded-[14px] border-none bg-white shadow"
            >
              <div className="bg-secondary-50/18 py-5">
                <div className="flex items-center gap-2 px-5">
                  <Avatar>
                    <AvatarImage src="https://github.com/shadcn.png" />
                    <AvatarFallback>CN</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-base text-tertiary-400">Sumit Ghimire</p>
                    <p className="text-xs text-tertiary-100">
                      sumitghimire018@gmail.com
                    </p>
                  </div>
                </div>

                <div className="mx-5 mt-3 w-fit rounded-full bg-primary-500 px-6 py-1 text-sm text-white capitalize">
                  Admin
                </div>

                <Separator className="my-4 bg-tertiary-50" />

                <Separator className="my-2 bg-tertiary-50" />

                <div onClick={() => !isPending && logout()}>
                  <MenuItem
                    icon={<LogOut size={16} />}
                    label={isPending ? "Logging out..." : "Logout"}
                  />
                </div>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}

export default Header

const MenuItem = ({
  path,
  icon,
  label,
}: {
  path?: string
  icon: React.ReactNode
  label: string
}) => {
  const navigate = useNavigate()
  return (
    <div
      onClick={() => {
        if (path) navigate(path)
      }}
      className="hover:bg-secondary-50 mx-1 flex cursor-pointer items-center gap-2 rounded-lg bg-transparent px-5 py-2 transition-colors"
    >
      <span className="text-tertiary-200">{icon}</span>
      <span className="text-sm text-tertiary-200">{label}</span>
    </div>
  )
}
