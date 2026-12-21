import { NavLink } from "react-router-dom";
import type { ReactNode } from "react";
import type { To } from "react-router-dom";
import clsx from "clsx";
import { House , Package, PcCase, Landmark } from "lucide-react";

interface SidebarLinkProps {
  to: To;
  children: ReactNode;
}

function SidebarLink({ to, children }: SidebarLinkProps) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        clsx("p-3 pl-4 hover:bg-sidebar-accent", isActive && "bg-sidebar-accent border-r-2 border-sidebar-primary")
      }
    >
      <span className="flex gap-3 items-center">
        {children}
      </span>
    </NavLink>
  );
}
export default function Sidebar() {
  return (
    <>
      <div className="w-60 min-h-screen border-r border-sidebar-border bg-sidebar text-sidebar-foreground flex flex-col">
        <h1 className="text-2xl font-bold p-5 pr-6">Flipr</h1>
          
        <SidebarLink to="/"><House size={18} />Home</SidebarLink>
        <SidebarLink to="/assets"><Package size={18} />Assets</SidebarLink>
        <SidebarLink to="/builds"><PcCase size={18} />Builds</SidebarLink>
        <SidebarLink to="/transactions"><Landmark size={18} />Transactions</SidebarLink>
      </div>
    </>
  );
}
