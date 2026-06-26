import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'

const CREST_URL = 'https://media.base44.com/images/public/6a12630c22b0dea052b9fde5/fbb10cd05_generated_image.png'

const navItems = [
  { path: '/', label: 'Dashboard', icon: '⬛' },
  { path: '/agents', label: 'Agents', icon: '🤖' },
  { path: '/automations', label: 'Automations', icon: '⚙️' },
  { path: '/knowledge', label: 'Knowledge', icon: '📚' },
  { path: '/settings', label: 'Settings', icon: '🔧' },
]

export default function AppShell({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="flex h-screen bg-[#0f1729] overflow-hidden">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? 'w-64' : 'w-16'
        } flex flex-col bg-[#1a2744] border-r border-[#c9921a]/20 transition-all duration-300 shrink-0`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5 border-b border-[#c9921a]/20">
          <img
            src={CREST_URL}
            alt="Foreman's Toolbox"
            className="w-9 h-9 object-contain shrink-0"
          />
          {sidebarOpen && (
            <div>
              <div className="text-[#c9921a] font-bold text-sm leading-tight">Foreman's Toolbox</div>
              <div className="text-slate-400 text-xs">AI Headquarters</div>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 space-y-1 px-2">
          {navItems.map(({ path, label, icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#c9921a]/20 text-[#c9921a] border border-[#c9921a]/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                }`
              }
            >
              <span className="text-base shrink-0">{icon}</span>
              {sidebarOpen && <span>{label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Toggle */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="m-3 p-2 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-white/5 transition-colors text-xs border border-white/10"
        >
          {sidebarOpen ? '← Collapse' : '→'}
        </button>
      </aside>

      {/* Main content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#0f1729]/80 backdrop-blur shrink-0">
          <div>
            <h1 className="text-white font-semibold text-lg">AI Headquarters</h1>
            <p className="text-slate-500 text-xs">Built for the Field. By the Field.</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-slate-400 text-xs">Systems Operational</span>
          </div>
        </header>

        {/* Page */}
        <div className="flex-1 overflow-y-auto p-6">
          {children}
        </div>
      </main>
    </div>
  )
}
