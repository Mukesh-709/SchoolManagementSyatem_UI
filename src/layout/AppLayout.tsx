// AppLayout.tsx
import React from "react";
import { SidebarProvider, useSidebar } from "../context/SidebarContext";
import { Outlet } from "react-router";
import AppHeader from "./AppHeader";
import Backdrop from "./Backdrop";
import AppSidebar from "./AppSidebar";

const LayoutContent: React.FC = () => {
  const { isExpanded, isHovered, isMobileOpen } = useSidebar();
  const sidebarWidth = isExpanded || isHovered ? 220 : 80; // sidebar width

  return (
    <div className="flex min-h-screen bg-theme-bg">
      {/* Sidebar */}
      <AppSidebar />

      {/* Mobile Backdrop */}
      <Backdrop />

      {/* Main Content */}
      <div
        className="flex-1 transition-all duration-300 ease-in-out"
        style={{ marginLeft: isMobileOpen ? 0 : `${sidebarWidth}px` }}
      >
        {/* Header */}
        <AppHeader />

        {/* Page Content */}
        <main
          className="mx-auto max-w-screen-2xl p-4 md:p-6 overflow-y-auto bg-theme-bg text-theme-text"
          style={{
            marginTop: "64px", // push content below header
            minHeight: "calc(100vh - 64px)", // full height minus header
          }}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
};

const AppLayout: React.FC = () => {
  return (
    <SidebarProvider>
      <LayoutContent />
    </SidebarProvider>
  );
};

export default AppLayout;