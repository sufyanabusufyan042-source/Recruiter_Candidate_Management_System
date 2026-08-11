import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar.jsx";
import Header from "./Header.jsx";
import "./MainLayout.css";

function MainLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="main-layout">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <div className="main-layout-content">
        <Header onMenuClick={() => setIsSidebarOpen(true)} />
        <main className="main-layout-page">
          {/* Har page (Dashboard, CandidateList, etc.) yahan render hota hai */}
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
