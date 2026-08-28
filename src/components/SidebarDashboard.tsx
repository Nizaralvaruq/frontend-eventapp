import React from 'react'
import { Link, useLocation } from 'react-router-dom'

interface SidebarDashboardProps {
  isOpen: boolean
}
const menus= [
  {
    name: "Home",
    path: "/",
  },
  {
    name: "Booking",
    path: "/dashboard/booking",
  }
]
const SidebarDashboard = ({ isOpen }: SidebarDashboardProps) => {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  }

  return (
    <aside
      className={`bg-white text-black transition-all duration-300 ${
        isOpen ? 'w-64' : 'w-0 -translate-x-full md:w-20 md:translate-x-0'
      } overflow-hidden flex flex-col`}
    >
      <div className="p-4 text-center">
      <img src="/image/logo.png" alt="Logo" className="h-12 w-auto mx-auto" />
      </div>
      <nav className="flex-1 p-4 space-y-2">
    <Link
      to="/"
        className={`block py-2 px-4 font-mono rounded transition-colors ${
        location.pathname === "/"
          ? "bg-blue-600 text-white font-semibold"
          : "text-black hover:text-amber-50 hover:bg-blue-600"
      }`}
      >
      Home
    </Link>
        <Link
          to="/dashboard"
          className={`block py-2 px-4 font-mono rounded transition-colors ${
            location.pathname === "/dashboard"
              ? 'bg-blue-600 text-white font-semibold'
              : 'text-black hover:text-amber-50 hover:bg-blue-600'
          }`}
        >
          Dashboard
        </Link>
        <Link
          to="/dashboard/events"
          className={`block py-2 px-4 font-mono rounded transition-colors ${
            isActive('/dashboard/events')
              ? 'bg-blue-600 text-white font-semibold'
              : 'text-black hover:text-amber-50 hover:bg-blue-600'
          }`}
        >
          Events
        </Link>
        <Link
          to="/dashboard/booking"
          className={`block py-2 px-4 font-mono rounded transition-colors ${
            isActive('/dashboard/booking')
              ? 'bg-blue-600 text-white font-semibold'
              : 'text-black hover:text-amber-50 hover:bg-blue-600'
          }`}
        >
          Booking
        </Link>
      </nav>
    </aside>
  )
}

export default SidebarDashboard
