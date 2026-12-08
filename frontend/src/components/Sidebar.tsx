import { NavLink } from "react-router-dom";
import type { ReactNode } from "react";
import type { To } from "react-router-dom";

interface SidebarLinkProps {
    to: To,
    children: ReactNode
}

function SidebarLink({ to, children }: SidebarLinkProps) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        isActive ? "bg-gray-300" : "hover:bg-gray-200"
      }
    >
      {children}
    </NavLink>
  );
}
export default function Sidebar() {
  return (
    <>
      <div className="w-60 min-h-screen border-r bg-gray-500 flex flex-col gap-2 p-5">
        <h1 className="text-lg font-bold">Flipr</h1>
        <SidebarLink to="/">Home</SidebarLink>
        <SidebarLink to="/assets">Assets</SidebarLink>
        <SidebarLink to="/builds">Builds</SidebarLink>
      </div>
    </>
  );
}
