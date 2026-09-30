import React, { useState } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { FiChevronRight, FiChevronDown } from "react-icons/fi";
import type { SidebarItemData } from "./type";
import { SidebarData } from "@/data";

const SidebarItem = ({ sidebarExpanded }: { sidebarExpanded: boolean }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [openMenus, setOpenMenus] = useState<number[]>([]);
  const [hoveredMenu, setHoveredMenu] = useState<number | null>(null);

  const toggleMenu = (id: number) => {
    setOpenMenus((prev) =>
      prev.includes(id) ? prev.filter((menuId) => menuId !== id) : [...prev, id]
    );
  };

  const isParentActive = (item: SidebarItemData): boolean => {
    if (item.path && item.path !== "" && location.pathname === item.path)
      return true;
    if (item.children) {
      return item.children.some(
        (child) =>
          child.path && child.path !== "" && location.pathname === child.path
      );
    }
    return false;
  };

  const renderItem = (item: SidebarItemData) => {
    const hasChildren = item.children && item.children.length > 0;
    const isOpen = openMenus.includes(item.id);
    const isHovered = hoveredMenu === item.id;
    const active = isParentActive(item);

    return (
      <div key={item.id} className="space-y-1">
        <div
          className="relative flex items-center"
          onMouseEnter={() => setHoveredMenu(item.id)}
          onMouseLeave={() => setHoveredMenu(null)}
        >
          {hasChildren ? (
            <div
              onClick={() => {
                if (item.path) navigate(item.path);
                toggleMenu(item.id);
              }}
              className={`group flex h-11 w-full cursor-pointer items-center rounded-lg px-3 transition-all duration-200
                ${active ? "bg-primary-500 text-white" : "text-tertiary-300 hover:bg-muted hover:text-tertiary-100"}
                ${!sidebarExpanded ? "justify-center" : ""}`}
            >
              {React.cloneElement(item.icon, {
                className: "h-[18px] w-[18px] shrink-0 transition-all duration-200",
              })}
              {sidebarExpanded && (
                <>
                  <span className="ml-3 flex-1 truncate text-[13.5px] font-normal">
                    {item.title}
                  </span>
                  <span className="ml-auto shrink-0 transition-transform duration-200">
                    {isOpen ? (
                      <FiChevronDown className="h-4 w-4" />
                    ) : (
                      <FiChevronRight className="h-4 w-4" />
                    )}
                  </span>
                </>
              )}
            </div>
          ) : (
            <NavLink
              to={item.path || "/"}
              onClick={() => setOpenMenus([])}
              className={({ isActive }) =>
                `group flex h-11 w-full items-center rounded-lg px-3 transition-all duration-200
                 ${isActive ? "bg-primary-500 text-white" : "text-tertiary-300 hover:bg-muted hover:text-tertiary-100"}
                 ${!sidebarExpanded ? "justify-center" : ""}`
              }
            >
              {React.cloneElement(item.icon, {
                className: "h-[18px] w-[18px] shrink-0 transition-all duration-200",
              })}
              {sidebarExpanded && (
                <span className="ml-3 truncate text-[13.5px] font-normal">
                  {item.title}
                </span>
              )}
            </NavLink>
          )}

          {!sidebarExpanded && hasChildren && isHovered && (
            <div
              className="absolute top-0 left-full z-50 ml-1 min-w-50 animate-in rounded-lg border border-gray-200 bg-white py-2 shadow-lg fade-in slide-in-from-left-2 duration-200"
              onMouseEnter={() => setHoveredMenu(item.id)}
              onMouseLeave={() => setHoveredMenu(null)}
            >
              <div className="border-b border-gray-100 px-4 py-2">
                <span className="font-medium text-gray-900">{item.title}</span>
              </div>
              <div className="py-1">
                {item.children!.map((child) => {
                  const isChildActive = location.pathname === child.path;
                  return (
                    <NavLink
                      key={child.id}
                      to={child.path}
                      className={`flex items-center px-4 py-2 transition-colors duration-200
                        ${isChildActive ? "bg-primary-500 text-white" : "text-gray-700 hover:text-primary"}`}
                    >
                      <span className="text-sm">{child.title}</span>
                    </NavLink>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {hasChildren && isOpen && sidebarExpanded && (
          <div className="ml-7 flex flex-col space-y-1 overflow-hidden border-l border-gray-100 pl-3 transition-all duration-300">
            {item.children!.map((child) => (
              <NavLink
                key={child.id}
                to={child.path}
                className={({ isActive }) =>
                  `flex h-9 items-center rounded-md px-2 text-[13px] transition-all duration-200
                   ${isActive ? "text-primary-500 font-medium" : "text-tertiary-300 hover:text-tertiary-100"}`
                }
              >
                {child.title}
              </NavLink>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6 px-3 py-5">
      {SidebarData.map((section) => (
        <div key={section.id} className="space-y-1">
          {sidebarExpanded && (
            <p className="px-3 pb-1 text-[11px] font-medium tracking-wide text-tertiary-300/70 uppercase">
              {section.label}
            </p>
          )}
          {section.items.map(renderItem)}
        </div>
      ))}
    </div>
  );
};

export default SidebarItem;
