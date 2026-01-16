


import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import SideBar from "./SideBar";
import Header from "../Header";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const Layout = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      <header className="w-full bg-white shadow-sm z-10">
        <Header />
      </header>

      <div className="flex flex-1 relative mt-20">
  <button
  onClick={() => setCollapsed(!collapsed)}
  className="
    fixed 
    top-25
    z-50 
    bg-white 
    shadow-md 
    border 
    rounded-full 
    w-8 h-8 
    flex items-center justify-center
    hover:bg-gray-100 
    transition-all
  "
  style={{ left: collapsed ? "0.5rem" : "16rem" }}
>
  {collapsed ? <FaChevronRight size={18} /> : <FaChevronLeft size={18} />}
</button>



        <div
          className={`fixed top-0 left-0 h-full bg-white shadow-sm border-r transition-all duration-300
        ${collapsed ? "w-0 overflow-hidden" : "w-64"}
      `}
        >
          {!collapsed && <SideBar />}
        </div>


        <main
          className={`flex-1 h-full overflow-auto bg-gray-50 p-4 transition-all duration-300
        ${collapsed ? "ml-0" : "ml-64"}
      `}
        >
          <Outlet />
        </main>
      </div>
    </div>

  );
};

export default Layout;
