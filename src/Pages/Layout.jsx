import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { Menu } from "lucide-react";
import Header from "../components/Header";
import { useState } from "react";

export default function Layout() {
    const [sidebarOpen, setSidebarOpen] = useState(true); // DEFAULT: OPEN
    
    return (
        <>
            <div className="flex h-screen w-full">
                <Sidebar isOpen={sidebarOpen}/>
                
                <main className="w-full p-3">
                    <Header toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

                    

                    <Outlet />    
                </main>
            </div>
        </>
    );
}