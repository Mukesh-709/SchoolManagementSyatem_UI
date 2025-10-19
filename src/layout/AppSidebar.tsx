// AppSidebar.tsx
import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useSidebar } from "../context/SidebarContext";
import { useAuth } from "../context/AuthContext";
import {
  BoxCubeIcon,
  ChevronDownIcon,
  GridIcon,
  ListIcon,
  PieChartIcon,
  PlugInIcon,
  UserIcon,
} from "../icons";
import { fetchUserMenus } from "../services/menuService";

type NavItem = {
  name: string;
  icon: React.ReactNode;
  path?: string;
  subItems?: { name: string; path: string; pro?: boolean; new?: boolean }[];
};

const iconMap: Record<string, React.ReactNode> = {
  GridIcon: <GridIcon />,
  ListIcon: <ListIcon />,
  UserIcon: <UserIcon />,
  PieChartIcon: <PieChartIcon />,
  BoxCubeIcon: <BoxCubeIcon />,
  PlugInIcon: <PlugInIcon />,
  ChevronDownIcon: <ChevronDownIcon />,
  default: <ListIcon />,
};

const AppSidebar: React.FC = () => {
  const { isExpanded, isMobileOpen, isHovered, setIsHovered } = useSidebar();
  const { setAllowedPaths } = useAuth();
  const location = useLocation();

  const [navItems, setNavItems] = useState<NavItem[]>([]);
  const [openSubmenu, setOpenSubmenu] = useState<{ index: number } | null>(null);
  //const [subMenuHeight, setSubMenuHeight] = useState<Record<string, number>>({});
  const subMenuRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const isActive = useCallback(
    (path: string) => location.pathname === path,
    [location.pathname]
  );

  // Load menus
  useEffect(() => {
    const loadMenus = async () => {
      try {
        const roleIds = JSON.parse(localStorage.getItem("roleIds") || "[]");
        const roleId = roleIds.length > 0 ? roleIds[0] : null;
        const tenantCode = localStorage.getItem("tenantCode") || undefined;
        const data = await fetchUserMenus(roleId, tenantCode);

        const mappedMenus: NavItem[] = data.map((menu: any) => ({
          name: menu.name,
          icon: iconMap[menu.icon] || iconMap.default,
          path: menu.path,
          subItems: menu.children?.map((child: any) => ({
            name: child.name,
            path: child.path,
            pro: child.pro,
            new: child.new,
          })),
        }));

        const allPaths = mappedMenus
          .flatMap((m) => [m.path, ...(m.subItems?.map((s) => s.path) || [])])
          .filter((p): p is string => Boolean(p));

        setNavItems(mappedMenus);
        setAllowedPaths(allPaths);
      } catch (error) {
        console.error("Sidebar menu load failed:", error);
      }
    };
    loadMenus();
  }, [setAllowedPaths]);

  useEffect(() => {
    let matched = false;
    navItems.forEach((nav, index) => {
      nav.subItems?.forEach((sub) => {
        if (isActive(sub.path)) {
          setOpenSubmenu({ index });
          matched = true;
        }
      });
    });
    if (!matched) setOpenSubmenu(null);
  }, [location, navItems, isActive]);

  useEffect(() => {
    if (openSubmenu !== null) {
      const key = `submenu-${openSubmenu.index}`;
      if (subMenuRefs.current[key]) {
        // setSubMenuHeight((prev) => ({
        //   ...prev,
        //   [key]: subMenuRefs.current[key]?.scrollHeight || 0,
        // }));
      }
    }
  }, [openSubmenu]);

  const toggleSubmenu = (index: number) => {
    setOpenSubmenu((prev) => (prev?.index === index ? null : { index }));
  };

 const renderMenuItems = (items: NavItem[]) => (
  <ul className="flex flex-col gap-2">
    {items.map((nav, index) => {
      const active = nav.subItems
        ? openSubmenu?.index === index
        : isActive(nav.path || "");

      return (
        <li key={nav.name}>
          {nav.subItems ? (
            <div>
              <div
                onClick={() => toggleSubmenu(index)}
                className={`w-full flex items-center px-3 py-2 rounded-lg cursor-pointer transition-all duration-300 select-none
                  ${active
                    ? "bg-theme-primary/10 text-theme-primary border-l-4 border-theme-primary"
                    : "text-theme-text hover:bg-theme-muted/50 hover:text-theme-text"
                  }`}
              >
                <span className="flex items-center justify-center w-10 h-10">
                  {nav.icon}
                </span>
                {(isExpanded || isHovered || isMobileOpen) && (
                  <>
                    <span className="ml-2 font-semibold">{nav.name}</span>
                    <ChevronDownIcon
                      className={`ml-auto w-5 h-5 transition-transform duration-300 ${
                        openSubmenu?.index === index ? "rotate-180" : ""
                      } ${active ? "text-theme-primary" : "text-theme-text"}`}
                    />
                  </>
                )}
              </div>

              {/* Submenu */}
              {nav.subItems &&
                openSubmenu?.index === index &&
                (isExpanded || isHovered || isMobileOpen) && (
                  <div className="ml-12 mt-1 space-y-1">
                    {nav.subItems.map((subItem) => (
                      <Link
                        key={subItem.path}
                        to={subItem.path}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all duration-300
                          ${isActive(subItem.path)
                            ? "bg-theme-primary/10 text-theme-primary border-l-2 border-theme-primary"
                            : "text-theme-text-secondary hover:bg-theme-muted/30 hover:text-theme-text"
                          }`}
                        style={{ textDecoration: "none" }}
                      >
                        <span className="w-2 h-2 rounded-full bg-current opacity-50"></span>
                        <span>{subItem.name}</span>
                      </Link>
                    ))}
                  </div>
                )}
            </div>
          ) : (
            <Link
              to={nav.path || "#"}
              className={`flex items-center px-3 py-2 rounded-lg transition-all duration-300
                ${active
                  ? "bg-theme-primary/10 text-theme-primary border-l-4 border-theme-primary"
                  : "text-theme-text hover:bg-theme-muted/50 hover:text-theme-text"
                }`}
              style={{ textDecoration: "none" }}
            >
              <span className="flex items-center justify-center w-10 h-10">
                {nav.icon}
              </span>
              {(isExpanded || isHovered || isMobileOpen) && (
                <span className="ml-2 font-semibold">{nav.name}</span>
              )}
            </Link>
          )}
        </li>
      );
    })}
  </ul>
);



  return (
    <aside
      className={`fixed top-0 left-0 h-screen transition-all duration-300 z-50 overflow-y-auto bg-theme-surface ${isExpanded || isHovered || isMobileOpen ? "w-56" : "w-20"
        } ${isMobileOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
      style={{
        boxShadow: "4px 0 30px rgba(0,0,0,0.12), 2px 0 10px rgba(0,0,0,0.08)",
        borderRadius: "0 16px 16px 0", // curves right side to match header
        borderRight: "none",
        backdropFilter: "blur(8px)",
        top: 0, // aligned with header
      }}
      onMouseEnter={() => !isExpanded && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >


      <div className="py-10 flex justify-center relative">
        <div className="flex items-center justify-center">
          {isExpanded || isHovered || isMobileOpen ? (
            <>
              {/* Light Logo */}
              <img
                src="/images/logo/gs_light_logo.png"
                alt="Logo"
                className="w-24 h-24 rounded-full dark:hidden object-cover"
              />
              {/* Dark Logo */}
              <img
                src="/images/logo/gs_dark_logo.png"
                alt="Logo Dark"
                className="w-24 h-24 rounded-full hidden dark:block object-cover"
              />
            </>
          ) : (
            <>
              {/* Compact Light Logo */}
              <img
                src="/images/logo/logo-icon.svg"
                alt="Logo"
                className="w-8 h-8 rounded-full dark:hidden object-cover"
              />
              {/* Compact Dark Logo */}
              <img
                src="/images/logo/gs_dark_logo.png"
                alt="Logo Dark"
                className="w-8 h-8 rounded-full hidden dark:block object-cover"
              />
            </>
          )}
        </div>
      </div>


      <nav className="px-2">{renderMenuItems(navItems)}</nav>
    </aside>
  );
};

export default AppSidebar;