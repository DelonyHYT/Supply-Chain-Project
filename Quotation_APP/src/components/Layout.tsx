import { Outlet, Link, useLocation } from "react-router-dom";
import { Bell, Settings, User, Infinity, LogOut } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { getRole, setRole } from "../lib/auth";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function Header() {
  const location = useLocation();
  const isActive = (path: string) => location.pathname.startsWith(path);
  const role = getRole();

  // Don't show header on login page
  if (location.pathname === "/login") return null;

  return (
    <header className="bg-surface shadow-sm sticky top-0 z-50">
      <div className="flex justify-between items-center w-full px-6 md:px-12 h-20 max-w-[1440px] mx-auto">
        {/* Logo */}
        <Link to={role === "admin" ? "/dashboard" : "/quotations"} className="flex items-center gap-2">
          <Infinity className="text-primary w-8 h-8" />
          <span className="text-xl md:text-2xl font-headline font-bold text-primary tracking-tight">QuotationHub</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8 h-full items-center">
          {role === "admin" && (
            <Link
              to="/dashboard"
              className={cn(
                "font-medium h-full flex items-center transition-colors duration-200",
                isActive("/dashboard")
                  ? "text-primary border-b-2 border-primary mt-[2px] font-bold"
                  : "text-on-surface-variant hover:text-primary"
              )}
            >
              Dashboard
            </Link>
          )}
          <Link
            to="/quotations"
            className={cn(
              "font-medium h-full flex items-center transition-colors duration-200",
              isActive("/quotations") || isActive("/quotation-entry")
                ? "text-primary border-b-2 border-primary mt-[2px] font-bold"
                : "text-on-surface-variant hover:text-primary"
            )}
          >
            Quotations
          </Link>
          <button className="text-on-surface-variant font-medium hover:text-primary transition-colors duration-200 h-full flex items-center">
            Suppliers
          </button>
          {role === "admin" && (
            <button className="text-on-surface-variant font-medium hover:text-primary transition-colors duration-200 h-full flex items-center">
              Reports
            </button>
          )}
          <button className="text-on-surface-variant font-medium hover:text-primary transition-colors duration-200 h-full flex items-center">
            Messages
          </button>
        </nav>

        {/* Trailing Actions */}
        <div className="flex items-center gap-4 text-primary">
          <button aria-label="notifications" className="hover:text-primary-container transition-colors duration-200 p-2 rounded-full hover:bg-surface-variant">
            <Bell className="w-5 h-5" />
          </button>
          <button aria-label="settings" className="hover:text-primary-container transition-colors duration-200 p-2 rounded-full hover:bg-surface-variant">
            <Settings className="w-5 h-5" />
          </button>
          <div className="group relative">
            <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center overflow-hidden border border-outline-variant cursor-pointer">
              <User className="text-on-secondary-container w-6 h-6" />
            </div>
            {/* Simple Dropdown for Logout */}
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-outline-variant opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <Link 
                to="/login" 
                onClick={() => setRole(null)}
                className="flex items-center gap-2 px-4 py-3 text-sm text-on-surface hover:bg-surface-low rounded-t-xl"
              >
                <LogOut className="w-4 h-4" /> Sign Out
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  const location = useLocation();
  if (location.pathname === "/login") return null;

  return (
    <footer className="bg-surface-container-low border-t border-surface-variant mt-auto">
      <div className="w-full py-8 px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4 max-w-[1440px] mx-auto">
        <div className="flex flex-col gap-1 items-center md:items-start text-center md:text-left">
          <span className="text-sm font-bold text-on-surface">QuotationHub</span>
          <span className="text-xs text-secondary">© 2024 QuotationHub Systems. Crafted for seamless procurement.</span>
        </div>
        <nav className="flex flex-wrap justify-center md:justify-end gap-6 text-xs font-semibold">
          <button className="text-on-secondary-container hover:text-primary transition-colors">Terms of Service</button>
          <button className="text-on-secondary-container hover:text-primary transition-colors">Privacy Policy</button>
          <button className="text-on-secondary-container hover:text-primary transition-colors">Supplier Portal Support</button>
          <button className="text-on-secondary-container hover:text-primary transition-colors">Contact Us</button>
        </nav>
      </div>
    </footer>
  );
}

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
