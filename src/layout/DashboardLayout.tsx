import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import SidebarDashboard from '../components/SidebarDashboard'
import NavbarDashboard from '../components/NavbarDashboard'

const DashboardLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen)
  }

  return (
    <div className="flex min-h-screen bg-slate-100">
      {/* Sidebar */}
      <SidebarDashboard isOpen={isSidebarOpen} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Navbar */}
        <NavbarDashboard ToggleSidebar={toggleSidebar} />

        {/* Dynamic Page Content */}
        <main className="p-6 flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout
