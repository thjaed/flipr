import { NavLink } from "react-router-dom";
import type { ReactNode } from "react";
import type { To } from "react-router-dom";
import clsx from "clsx";

interface SidebarLinkProps {
  to: To;
  children: ReactNode;
}

function SidebarLink({ to, children }: SidebarLinkProps) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        clsx("p-3 pl-4 hover:bg-neutral-900 text-neutral-300", isActive && "bg-neutral-900 border-r-4 border-green-700")
      }
    >
      {children}
    </NavLink>
  );
}
export default function Sidebar() {
  return (
    <>
      <div className="w-60 min-h-screen border-r border-neutral-900 bg-neutral-950 flex flex-col">
        <h1 className="text-2xl font-bold p-5 pr-6">Flipr</h1>
        <SidebarLink to="/">Home</SidebarLink>
        <SidebarLink to="/assets">Assets</SidebarLink>
        <SidebarLink to="/builds">Builds</SidebarLink>
      </div>
    </>
  );
}
