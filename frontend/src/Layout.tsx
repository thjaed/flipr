import { Outlet } from "react-router-dom";
import Sidebar from "./components/Sidebar";

export default function Layout() {
  return (
    <>
    <div className="flex h-screen overflow-hidden gap-2 bg-background text-foreground">
      <aside>
        <Sidebar />
      </aside>
        
      <main className="min-w-0 flex-1 overflow-y-auto">
        <Outlet />
      </main>
        
    </div>
    </>
  );
}