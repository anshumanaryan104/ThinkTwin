import { NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'

function Sidebar({ user, setUser }) {
  const navigate = useNavigate()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleLogout = () => {
    localStorage.removeItem('user')
    setUser(null)
    navigate('/signin')
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-[#1a1a1a] border border-[#2d2d2d] text-gray-400 hover:text-white transition-colors"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {isMobileMenuOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Overlay for mobile */}
      {isMobileMenuOpen && (
        <div
          onClick={closeMobileMenu}
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
        />
      )}

      {/* Sidebar */}
      <div className={`fixed lg:static w-64 h-screen bg-[#1a1a1a] border-r border-[#2d2d2d] flex flex-col p-4 z-40 transition-transform duration-300 ${
        isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>
      {/* Logo/Title */}
      <div className="mb-8">
        <NavLink to="/">
          <h1 className="text-3xl font-semibold text-white">ThinkTwin</h1>
        </NavLink>
      </div>

      {/* Navigation Links */}
      <nav className="flex flex-col gap-3 flex-1">
        <NavLink
          to="/todo"
          onClick={closeMobileMenu}
          className={({ isActive }) =>
            `px-6 py-5 rounded-lg text-left text-xl transition-colors ${
              isActive
                ? 'bg-[#2d2d2d] text-white'
                : 'text-gray-400 hover:bg-[#252525] hover:text-white'
            }`
          }
        >
          To-Do List
        </NavLink>
        <NavLink
          to="/events"
          onClick={closeMobileMenu}
          className={({ isActive }) =>
            `px-6 py-5 rounded-lg text-left text-xl transition-colors ${
              isActive
                ? 'bg-[#2d2d2d] text-white'
                : 'text-gray-400 hover:bg-[#252525] hover:text-white'
            }`
          }
        >
          Events
        </NavLink>
      </nav>

      {/* User Profile & Logout */}
      <div className="border-t border-[#2d2d2d] pt-4">
        {user && (
          <div className="mb-4">
            <div className="px-4 py-2 rounded-lg bg-[#252525]">
              <p className="text-gray-400 text-xs mb-1">Logged in as</p>
              <p className="text-white text-sm font-medium truncate">{user.name}</p>
            </div>
          </div>
        )}
        <button
          onClick={handleLogout}
          className="w-full px-4 py-3 rounded-lg bg-[#2d2d2d] hover:bg-[#353535] text-gray-400 hover:text-white transition-colors text-left flex items-center gap-3"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          <span className="text-lg">Logout</span>
        </button>
      </div>
    </div>
    </>
  );
}

export default Sidebar;
