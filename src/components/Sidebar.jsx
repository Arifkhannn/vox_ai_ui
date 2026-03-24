import { useMemo } from "react";
import { NavLink } from "react-router-dom";
import { HiOutlineViewGrid, HiOutlineUser, HiOutlineCog } from "react-icons/hi";
import { FiLayers, FiArrowRight } from "react-icons/fi";
import { MdOutlineIntegrationInstructions } from "react-icons/md";
import { TbDatabase } from "react-icons/tb";
import { BsCalendar2Week } from "react-icons/bs";

function NavItem({ to, icon, label }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        isActive
          ? "w-full flex items-center justify-between bg-blue-600/30 hover:bg-blue-600/40 p-3 rounded-xl text-gray-100 transition"
          : "w-full flex items-center justify-between bg-white/5 hover:bg-white/10 p-3 rounded-xl text-gray-300 transition"
      }
    >
      <div className="flex items-center gap-3">
        <span className="text-lg">{icon}</span>
        <span>{label}</span>
      </div>

      <div className="w-6 h-6 flex items-center justify-center rounded-full bg-blue-600 text-xs">
        <FiArrowRight />
      </div>
    </NavLink>
  );
}

export default function Sidebar() {
  const items = useMemo(
    () => [
      { to: "/", label: "General Dashboard", icon: <HiOutlineViewGrid className="text-lg" /> },
      { to: "/data-pool", label: "Data Pool", icon: <TbDatabase className="text-lg" /> },
      { to: "/sectors", label: "Sector's", icon: <FiLayers className="text-lg" /> },
      { to: "/schedule", label: "Schedules", icon: <BsCalendar2Week className="text-lg" /> },
      { to: "/integrations", label: "All Integration", icon: <MdOutlineIntegrationInstructions className="text-lg" /> },
      { to: "/integrations", label: "General Integration", icon: <MdOutlineIntegrationInstructions className="text-lg" /> },
      { to: "/user-management", label: "User Management", icon: <HiOutlineUser className="text-lg" /> },
      { to: "/settings", label: "Settings", icon: <HiOutlineCog className="text-lg" /> },
    ],
    []
  );

  return (
    <div className="w-[270px] h-screen bg-[#0E1420] p-6 flex flex-col justify-between rounded-3xl border border-white/5">
      <div>
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-400 to-blue-500"></div>
          <div>
            <h1 className="text-lg font-semibold tracking-wide">Levana</h1>
            <p className="text-xs text-gray-400 -mt-1">Digital</p>
          </div>
        </div>

        <p className="text-gray-400 text-xs mb-3">General Dashboard</p>

        <div className="space-y-2 text-sm">
          {items.map((item) => (
            <NavItem key={`${item.to}-${item.label}`} to={item.to} icon={item.icon} label={item.label} />
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-4 rounded-2xl text-sm shadow-lg shadow-blue-900/40">
        <p className="font-medium mb-1">Need Help?</p>
        <p className="text-xs text-blue-100 opacity-80">Please feel free to contact us anytime.</p>
      </div>
    </div>
  );
}
