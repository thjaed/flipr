import { Outlet } from "react-router-dom";
import Sidebar from "./components/Sidebar";

export default function Layout() {
  return (
    <>
    <main className="flex gap-2 bg-black text-white">
        <Sidebar />
        <div className="mx-auto px-10 mt-10 max-w-5xl w-full">
            <Outlet />
        </div>
        
    </main>
    </>
  );
}
