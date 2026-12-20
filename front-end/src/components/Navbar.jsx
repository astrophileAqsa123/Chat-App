import { Link, NavLink } from "react-router-dom";
import {
  CircleDashed,
  LogOut,
  MessageCircle,
  MessageSquare,
  Settings,
  User,
  Users,
} from "lucide-react";
import { useAuthStore } from "../store/useAuthStore.js";

const TABS = [
  { to: "/", label: "Chats", icon: MessageCircle, end: true },
  { to: "/status", label: "Statuses", icon: CircleDashed },
  { to: "/groups", label: "Groups", icon: Users },
  { to: "/settings", label: "Settings", icon: Settings },
];

const closeMenu = () => {
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
};

const Navbar = () => {
  const { logout, authUser } = useAuthStore();

  return (
    <>
      {/* Top bar */}
      <header className="fixed inset-x-0 top-0 z-40 h-14 border-b border-base-300 bg-base-100/85 backdrop-blur-md md:h-16">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-3 px-4 md:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-content">
              <MessageSquare className="size-[18px]" />
            </span>
            <span className="text-lg font-semibold tracking-tight">Chatty</span>
          </Link>

          {/* Desktop navigation */}
          {authUser && (
            <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
              {TABS.slice(0, 3).map(({ to, label, icon: Icon, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-primary text-primary-content"
                        : "text-base-content/70 hover:bg-base-200 hover:text-base-content"
                    }`
                  }
                >
                  <Icon className="size-4" />
                  {label}
                </NavLink>
              ))}
            </nav>
          )}

          <div className="flex items-center gap-1.5">
            <NavLink
              to="/settings"
              aria-label="Settings"
              className={({ isActive }) =>
                `btn btn-ghost btn-circle btn-sm ${authUser ? "hidden md:inline-flex" : ""} ${
                  isActive ? "bg-base-200" : ""
                }`
              }
            >
              <Settings className="size-[18px]" />
            </NavLink>

            {authUser ? (
              <div className="dropdown dropdown-end">
                <div
                  tabIndex={0}
                  role="button"
                  aria-label="Account menu"
                  className="btn btn-ghost h-10 min-h-0 gap-2 rounded-full px-1 md:pr-3"
                >
                  <img
                    src={authUser.profilePic?.trim() || "/avatar1.png"}
                    alt=""
                    className="size-8 rounded-full object-cover"
                  />
                  <span className="hidden max-w-32 truncate text-sm font-medium md:inline">
                    {authUser.fullName}
                  </span>
                </div>
                <ul
                  tabIndex={0}
                  className="dropdown-content menu z-50 mt-2 w-52 rounded-box border border-base-300 bg-base-100 p-2 shadow-lg"
                >
                  <li>
                    <Link to="/profile" onClick={closeMenu}>
                      <User className="size-4" /> Profile
                    </Link>
                  </li>
                  <li>
                    <button
                      onClick={() => {
                        closeMenu();
                        logout();
                      }}
                      className="text-error"
                    >
                      <LogOut className="size-4" /> Log out
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <Link to="/login" className="btn btn-primary btn-sm">
                Log in
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Mobile tab bar */}
      {authUser && (
        <nav
          aria-label="Primary"
          className="fixed inset-x-0 bottom-0 z-40 border-t border-base-300 bg-base-100/90 backdrop-blur-md md:hidden"
        >
          <ul className="grid h-14 grid-cols-4">
            {TABS.map(({ to, label, icon: Icon, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `flex h-full flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
                      isActive ? "font-semibold text-base-content" : "text-base-content/60"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className={`grid h-7 w-12 place-items-center rounded-full transition-colors ${
                          isActive ? "bg-primary text-primary-content" : ""
                        }`}
                      >
                        <Icon className="size-5" />
                      </span>
                      {label}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
};

export default Navbar;
