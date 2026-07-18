import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import Home from "./pages/Home";
import Builder from "./pages/Builder";
import Preview from "./pages/Preview";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import RequireAuth from "./components/ui/RequireAuth";
import ThemeToggle from "./components/ui/ThemeToggle";
import { useTheme } from "./hooks/useTheme";
import { getCurrentUser, logout } from "./services/auth";

function AppContent() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string } | null>(() => getCurrentUser());
  const profileRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const h = () => setUser(getCurrentUser());
    window.addEventListener("authChange", h);
    return () => window.removeEventListener("authChange", h);
  }, []);

  useEffect(() => {
    const closeProfile = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", closeProfile);
    return () => document.removeEventListener("mousedown", closeProfile);
  }, []);

  const isActive = (path: string) =>
    location.pathname === path
      ? "text-blue-600 dark:text-blue-400 font-semibold"
      : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-slate-100";

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/builder", label: "Builder" },
    { to: "/preview", label: "Preview" },
    ...(!user ? [{ to: "/login", label: "Login" }, { to: "/signup", label: "Sign up" }] : []),
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-950/90 backdrop-blur-md border-b border-gray-200 dark:border-slate-700 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3 group">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-sm sm:text-lg transform group-hover:scale-110 transition-transform">
              A
            </div>
            <h1 className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent hidden sm:block">
              AI Resume Builder
            </h1>
            <h1 className="text-base sm:hidden font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Resume
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-4 lg:gap-8">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition-all ${isActive(link.to)}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side: Theme + Profile + Mobile Menu */}
          <div className="flex items-center gap-2 sm:gap-4">
            <ThemeToggle />
            {user && (
              <div className="relative hidden sm:flex items-center" ref={profileRef}>
                <button
                  type="button"
                  className="flex items-center gap-3 px-3 py-2 rounded-full border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:shadow-sm transition-colors"
                  onClick={() => setProfileOpen(open => !open)}
                >
                  <span className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-600 text-white font-semibold text-sm">
                    {user.name ? user.name.split(" ").map(part => part[0]).join("").slice(0, 2).toUpperCase() : "U"}
                  </span>
                  <span className="text-sm text-gray-700 dark:text-gray-300">{user.name}</span>
                </button>
                {profileOpen && (
                  <div className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-950 shadow-lg overflow-hidden z-20">
                    <div className="p-4 border-b border-gray-100 dark:border-slate-800">
                      <p className="text-sm font-semibold text-slate-900 dark:text-gray-100">Signed in as</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400 break-words">{user.email}</p>
                    </div>
                    <Link
                      to="/profile"
                      className="block w-full text-left px-4 py-3 text-sm text-slate-900 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-slate-900"
                      onClick={() => setProfileOpen(false)}
                    >
                      View Profile
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        logout();
                        setUser(null);
                        setProfileOpen(false);
                      }}
                      className="w-full text-left px-4 py-3 text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-slate-900"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-900 transition-colors"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 dark:border-slate-700 bg-white/80 dark:bg-slate-950/90 backdrop-blur-md">
            <nav className="px-4 py-4 space-y-2">
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-2 rounded-lg font-medium transition-all ${isActive(link.to)}`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            {user && (
              <div className="border-t border-gray-200 dark:border-slate-700 px-4 py-4 space-y-3">
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-gray-100">Signed in as</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400 break-words">{user.email}</p>
                </div>
                <Link
                  to="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full text-center rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-gray-100 px-4 py-3 text-sm font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                  View Profile
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setUser(null);
                    setMobileMenuOpen(false);
                  }}
                  className="w-full rounded-lg bg-red-600 text-white px-4 py-3 text-sm font-semibold hover:bg-red-700 transition-colors"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </header>

      {/* 🔴 FIXED: Main Content Routing Grid setup kiya hai */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          
          {/* ✅ Temporary Open: RequireAuth hata diya hai taaki pages check ho sakein */}
          <Route path="/builder" element={<Builder />} />
          <Route path="/preview" element={<Preview />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </main>
      </main>
    </div>
  );
}

function App() {
  useTheme();
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;