"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { TbAperture } from "react-icons/tb";
import { FiMenu } from "react-icons/fi";
import { useAuth } from "./AuthProvider";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "/", label: "Home" },
  { href: "/studios", label: "Explore Studios" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/about", label: "About Us" },
];

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 text-2xl font-extrabold tracking-tight">
      <TbAperture className="h-8 w-8 text-primary" />
      <span>
        Studio<span className="text-primary">Space</span>
      </span>
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const { user, loading, logout } = useAuth();
  const closeMenu = () => document.activeElement?.blur();
  const active = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 border-b border-base-300 bg-base-100/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6">
        <div className="flex items-center gap-1">
          <div className="dropdown lg:hidden">
            <button tabIndex={0} className="btn btn-ghost btn-circle" aria-label="Open menu">
              <FiMenu className="h-5 w-5" />
            </button>
            <ul tabIndex={0} className="menu dropdown-content z-10 mt-3 w-56 rounded-box bg-base-100 p-2 shadow-lg">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={closeMenu} className={active(l.href) ? "font-bold text-primary" : ""}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Logo />
        </div>

        <nav className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition hover:bg-base-200 ${
                    active(l.href) ? "bg-primary/10 text-primary" : ""
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {loading ? (
            <div className="skeleton h-10 w-10 rounded-full" />
          ) : user ? (
            <div className="dropdown dropdown-end">
              <button tabIndex={0} className="avatar" aria-label="Open profile menu">
                <div className="h-10 w-10 rounded-full ring-2 ring-primary ring-offset-2 ring-offset-base-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={user.image || "https://i.ibb.co/4pDNDk1/avatar.png"} alt={user.name} referrerPolicy="no-referrer" />
                </div>
              </button>
              <ul tabIndex={0} className="menu dropdown-content z-10 mt-3 w-64 rounded-box bg-base-100 p-2 shadow-xl">
                <li className="pointer-events-none px-3 py-2">
                  <span className="font-bold">{user.name}</span>
                  <span className="text-xs opacity-60">{user.email}</span>
                </li>
                <div className="divider my-0" />
                <li><Link href="/dashboard" onClick={closeMenu}>Dashboard</Link></li>
                <li><Link href="/add-studio" onClick={closeMenu}>Add New Studio</Link></li>
                <li><Link href="/my-listings" onClick={closeMenu}>My Studio Listings</Link></li>
                <li><Link href="/my-bookings" onClick={closeMenu}>My Bookings</Link></li>
                <li><Link href="/wishlist" onClick={closeMenu}>Saved Studios</Link></li>
                <li>
                  <button onClick={() => { closeMenu(); logout(); }} className="text-error">
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            <>
              <Link href="/login" className="btn btn-ghost rounded-full">Login</Link>
              <Link href="/register" className="btn-brand hidden sm:inline-flex">Register</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
