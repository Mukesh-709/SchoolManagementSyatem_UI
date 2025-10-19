import { useRef, useEffect } from "react";
import { useSidebar } from "../context/SidebarContext";
//import { useTheme } from "../context/ThemeContext";

import { ThemeToggleButton } from "../components/common/ThemeToggleButton";
import NotificationDropdown from "../components/header/NotificationDropdown";
import UserDropdown from "../components/header/UserDropdown";

const AppHeader: React.FC = () => {
  //const { theme } = useTheme();
  const { isExpanded, isHovered, toggleSidebar, toggleMobileSidebar } = useSidebar();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleHamburgerClick = () => {
    if (window.innerWidth >= 1024) {
      toggleSidebar(); // desktop
    } else {
      toggleMobileSidebar(); // mobile
    }
  };

  // Sidebar width
  const sidebarWidth = isExpanded || isHovered ? 224 : 80; // w-56=224px, w-20=80px
  const headerHeight = 64; // px

  return (
   <header
  className="fixed top-0 left-0 z-50 transition-all duration-300 backdrop-blur-md"
  style={{
    background: "var(--theme-card)",
    color: "var(--theme-text)",
    width: `calc(100% - ${sidebarWidth}px)`,
    height: `${headerHeight}px`,
    display: "flex",
    alignItems: "center",
    padding: "0 24px",
    zIndex: 999,
    boxShadow: "0 10px 30px rgba(0,0,0,0.12), 0 4px 6px rgba(0,0,0,0.08)",
    borderBottom: "none",
    borderRadius: "0 0 16px 16px",
    marginLeft: `${sidebarWidth}px`, // same as sidebar width
  }}
>


      {/* Hamburger */}
      <button
        onClick={handleHamburgerClick}
        className="flex items-center justify-center w-10 h-10 rounded-lg bg-theme-surface-hover hover:bg-theme-bg-secondary transition-colors text-theme-text"
        aria-label="Toggle Sidebar"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>

      <div className="flex-1"></div>

      <div className="flex items-center gap-3">
        <ThemeToggleButton />
        <NotificationDropdown />
        <UserDropdown />
      </div>
    </header>
  );
};

export default AppHeader;