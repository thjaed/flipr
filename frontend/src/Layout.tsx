import { Outlet } from "react-router-dom";
import Sidebar from "./components/Sidebar";

export default function Layout() {
  return (
    <>
    <main className="flex gap-2">
        <Sidebar />
        <div className="p-5">
            <Outlet />
        </div>
        
    </main>
    </>
  );
}
