import React, { useState, useEffect, useRef } from 'react'
import { Link, useNavigate, useLocation } from 'react-router'
import { usePuterStore } from '~/lib/putur'

const Navbar = () => {
  const { auth } = usePuterStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [showMenu, setShowMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  
  // استخدام ref منفصل لكل شاشة لمنع تضارب الـ DOM
  const desktopMenuRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  const isUploadPage = location.pathname === '/upload';

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      // إغلاق قائمة الـ Desktop إذا تما الضغط خارجها
      if (desktopMenuRef.current && !desktopMenuRef.current.contains(target)) {
        setShowMenu(false);
      }

      // إغلاق قائمة الـ Mobile إذا تم الضغط خارجها
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(target)) {
        setShowMobileMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSignOut = async () => {
    setShowMenu(false);
    setShowMobileMenu(false);
    if (auth.signOut) {
      await auth.signOut();
    }
    navigate('/');
  };

  return (
    <nav className="navbar relative flex items-center justify-between px-4 sm:px-8 py-3 bg-white rounded-full shadow-sm max-w-5xl mx-auto my-4 w-[calc(100%-2rem)] sm:w-full">
      <Link to="/">
        <p className="text-xl sm:text-2xl font-bold text-gradient">RESUMIND</p>
      </Link>

      {/* Desktop View */}
      <div className="hidden sm:flex items-center gap-3" ref={desktopMenuRef}>
        {!isUploadPage && (
          <Link 
            to="/upload" 
            onClick={(e) => {
              if (!auth.isAuthenticated) {
                e.preventDefault();
                navigate('/auth?next=/upload');
              }
            }} 
            className="primary-button text-sm px-5 py-2.5 rounded-full font-semibold whitespace-nowrap"
          >
            Upload Resume
          </Link>
        )}

        {auth.isAuthenticated && (
          <div className="relative">
            <button
              onClick={() => setShowMenu((prev) => !prev)}
              className="w-9 h-9 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center font-semibold text-indigo-600 hover:bg-indigo-100 transition-all cursor-pointer"
            >
              {auth.user?.username?.[0]?.toUpperCase() || 'U'}
            </button>

            {showMenu && (
              <div className="absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50 animate-in fade-in duration-200">
                <div className="px-4 py-2 border-b border-gray-50">
                  <p className="text-xs text-gray-400">Signed in as</p>
                  <p className="text-sm font-semibold text-gray-800 truncate">{auth.user?.username}</p>
                </div>
                <button
                  onClick={handleSignOut}
                  className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Mobile Menu Button & Dropdown */}
      <div className="flex sm:hidden items-center gap-2" ref={mobileMenuRef}>
        <button
          onClick={() => setShowMobileMenu((prev) => !prev)}
          className="p-2 text-gray-600 hover:text-indigo-600 focus:outline-none cursor-pointer"
          aria-label="Toggle Menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {showMobileMenu ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        {showMobileMenu && (
          <div className="absolute top-full right-0 mt-3 w-56 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-gray-100 p-3 z-50 flex flex-col gap-3 animate-in fade-in duration-200">
            {auth.isAuthenticated && (
              <div className="px-3 py-2 border-b border-gray-100">
                <p className="text-xs text-gray-400">Signed in as</p>
                <p className="text-sm font-semibold text-gray-800 truncate">{auth.user?.username}</p>
              </div>
            )}

            {!isUploadPage && (
              <Link 
                to="/upload" 
                onClick={(e) => {
                  setShowMobileMenu(false);
                  if (!auth.isAuthenticated) {
                    e.preventDefault();
                    navigate('/auth?next=/upload');
                  }
                }} 
                className="primary-button text-sm py-2.5 rounded-xl font-semibold text-center w-full"
              >
                Upload Resume
              </Link>
            )}

            {auth.isAuthenticated && (
              <button
                onClick={handleSignOut}
                className="w-full text-center py-2 text-sm text-red-500 hover:bg-red-50 rounded-xl transition-colors cursor-pointer font-medium"
              >
                Sign Out
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar;