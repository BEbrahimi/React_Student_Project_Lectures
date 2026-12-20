
import { useState } from "react";

import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  ClipboardList,
  CreditCard,
  FileText,
  CalendarCheck,
  BarChart3,
  Settings,
  LogOut,
  X,
  UserRound,
  UserX,
  ChevronDown,
} from "lucide-react";

// ==========================================
// 1. MENU ITEMS
// ==========================================

const menuItems = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Student",
    icon: Users,
  },
  {
    name: "Teachers",
    icon: GraduationCap,
  },
  {
    name: "Courses",
    icon: BookOpen,
  },

  // Users Dropdown Menu
  {
    name: "Users",
    icon: Users,

    submenu: [
      {
        name: "All Users",
        icon: UserRound,
      },
      {
        name: "Block Users",
        icon: UserX,
      },
    ],
  },

  {
    name: "Enrollments",
    icon: ClipboardList,
  },
  {
    name: "Payments",
    icon: CreditCard,
  },
  {
    name: "Exams",
    icon: FileText,
  },
  {
    name: "Attendance",
    icon: CalendarCheck,
  },
  {
    name: "Reports",
    icon: BarChart3,
  },
];

// ==========================================
// 2. SIDEBAR COMPONENT
// ==========================================

function Sidebar({
  activePage,
  setActivePage,
  isOpen,
  onClose,
}) {

  // State for Dropdown Menu
  const [expandedMenu, setExpandedMenu] = useState(null);

  // ========================================
  // 3. HANDLE MAIN MENU CLICK
  // ========================================

  const handleMenuClick = (item) => {

    // Check if item has submenu
    if (item.submenu) {

      // Open or Close Dropdown
      setExpandedMenu((previousMenu) =>
        previousMenu === item.name ? null : item.name
      );

    } else {

      // Select Main Menu Item
      setActivePage(item.name);

      // Close Sidebar on Mobile
      onClose();

    }

  };

  // ========================================
  // 4. HANDLE SUBMENU CLICK
  // ========================================

  const handleSubmenuClick = (subItem) => {

    // Select Submenu
    setActivePage(subItem.name);

    // Close Sidebar on Mobile
    onClose();

  };

  // ========================================
  // 5. HANDLE SETTINGS CLICK
  // ========================================

  const handleSettingsClick = () => {

    setActivePage("Settings");

    onClose();

  };

  // ========================================
  // 6. MAIN RETURN
  // ========================================

  return (

    <>

      {/* ================================== */}
      {/* MOBILE OVERLAY */}
      {/* ================================== */}

      {isOpen && (

        <div
          onClick={onClose}
          className="
            fixed inset-0
            bg-black/50
            z-40
            lg:hidden
          "
        />

      )}

      {/* ================================== */}
      {/* SIDEBAR */}
      {/* ================================== */}

      <aside
        className={`
          fixed top-0 left-0 z-50

          w-64 h-screen

          bg-[#172554] text-white

          flex flex-col

          transition-transform duration-300

          ${isOpen ? "translate-x-0" : "-translate-x-full"}

          lg:translate-x-0
        `}
      >

        {/* ================================== */}
        {/* LOGO SECTION */}
        {/* ================================== */}

        <div className="
          h-20 px-6
          flex items-center justify-between
          border-b border-white/10
          shrink-0
        ">

          <div className="flex items-center gap-3">

            {/* Logo Icon */}

            <div className="
              w-10 h-10
              bg-blue-600
              rounded-xl
              flex items-center justify-center
            ">

              <GraduationCap size={24} />

            </div>

            {/* Logo Text */}

            <div>

              <h1 className="text-xl font-bold">
                TechLearn
              </h1>

              <p className="text-xs text-slate-400">
                Education Platform
              </p>

            </div>

          </div>

          {/* Mobile Close Button */}

          <button
            onClick={onClose}
            className="lg:hidden text-slate-300 hover:text-white"
          >

            <X size={22} />

          </button>

        </div>

        {/* ================================== */}
        {/* NAVIGATION SECTION */}
        {/* ================================== */}

        <nav className="
          flex-1
          px-4 py-6
          overflow-y-auto
        ">

          {/* Main Menu Title */}

          <p className="
            text-xs
            uppercase
            tracking-wider
            text-slate-400
            px-3 mb-4
          ">

            Main Menu

          </p>

          {/* ================================== */}
          {/* MENU ITEMS */}
          {/* ================================== */}

          <div className="space-y-2">

            {menuItems.map((item) => {

              // Main Menu Icon
              const Icon = item.icon;

              // Check Dropdown Status
              const isExpanded = expandedMenu === item.name;

              // Check Active Main Menu
              const isActive = activePage === item.name;

              // Check Active Submenu
              const hasActiveSubmenu = item.submenu?.some(
                (subItem) => subItem.name === activePage
              );

              return (

                <div key={item.name}>

                  {/* ================================== */}
                  {/* MAIN MENU BUTTON */}
                  {/* ================================== */}

                  <button
                    onClick={() => handleMenuClick(item)}
                    aria-expanded={item.submenu ? isExpanded : undefined}
                    className={`
                      w-full

                      flex items-center justify-between

                      px-4 py-3

                      rounded-xl

                      transition-all duration-200

                      text-sm font-medium

                      ${
                        isActive || hasActiveSubmenu
                          ? "bg-blue-600 text-white shadow-lg shadow-blue-900/30"
                          : "text-slate-300 hover:bg-white/10 hover:text-white"
                      }
                    `}
                  >

                    {/* Icon and Name */}

                    <div className="flex items-center gap-3">

                      <Icon size={19} />

                      <span>
                        {item.name}
                      </span>

                    </div>

                    {/* Dropdown Arrow */}

                    {item.submenu && (

                      <ChevronDown
                        size={17}
                        className={`
                          transition-transform duration-300

                          ${isExpanded ? "rotate-180" : ""}
                        `}
                      />

                    )}

                  </button>

                  {/* ================================== */}
                  {/* SUBMENU SECTION */}
                  {/* ================================== */}

                  {item.submenu && (

                    <div
                      className={`
                        grid

                        transition-all duration-300

                        ${
                          isExpanded
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        }
                      `}
                    >

                      <div className="overflow-hidden">

                        <div className="
                          ml-6
                          mt-2
                          pl-4
                          border-l border-slate-600
                          space-y-1
                        ">

                          {/* Submenu Items */}

                          {item.submenu.map((subItem) => {

                            // Submenu Icon
                            const SubIcon = subItem.icon;

                            // Check Active Submenu
                            const subActive =
                              activePage === subItem.name;

                            return (

                              <button
                                key={subItem.name}

                                onClick={() =>
                                  handleSubmenuClick(subItem)
                                }

                                className={`
                                  w-full

                                  flex items-center gap-3

                                  px-3 py-2.5

                                  rounded-lg

                                  text-sm

                                  transition-all duration-200

                                  ${
                                    subActive
                                      ? "bg-blue-500/20 text-blue-300 font-semibold"
                                      : "text-slate-400 hover:text-white hover:bg-white/10"
                                  }
                                `}
                              >

                                {/* Submenu Icon */}

                                <SubIcon size={17} />

                                {/* Submenu Name */}

                                <span>
                                  {subItem.name}
                                </span>

                              </button>

                            );

                          })}

                        </div>

                      </div>

                    </div>

                  )}

                </div>

              );

            })}

          </div>

          {/* ================================== */}
          {/* SYSTEM SECTION */}
          {/* ================================== */}

          <p className="
            text-xs
            uppercase
            tracking-wider
            text-slate-400
            px-3
            mt-8 mb-4
          ">

            System

          </p>

          {/* Settings Button */}

          <button
            onClick={handleSettingsClick}

            className={`
              w-full

              flex items-center gap-3

              px-4 py-3

              rounded-xl

              text-sm

              transition-all duration-200

              ${
                activePage === "Settings"
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-white/10 hover:text-white"
              }
            `}
          >

            <Settings size={19} />

            <span>
              Settings
            </span>

          </button>

        </nav>

        {/* ================================== */}
        {/* LOGOUT SECTION */}
        {/* ================================== */}

        <div className="
          p-4
          border-t border-white/10
          shrink-0
        ">

          <button

            onClick={() => console.log("Logout clicked")}

            className="
              w-full

              flex items-center gap-3

              px-4 py-3

              rounded-xl

              text-slate-300

              hover:bg-red-500/20
              hover:text-red-400

              transition-all duration-200

              text-sm
            "
          >

            <LogOut size={19} />

            <span>
              Logout
            </span>

          </button>

        </div>

      </aside>

    </>

  );

}

export default Sidebar;
