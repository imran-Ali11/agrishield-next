'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { signOut, useSession } from 'next-auth/react';
import {
  Sprout, LayoutDashboard, Home, LogIn, UserPlus,
  LogOut, UserCircle, Menu, X
} from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const { data: session } = useSession();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClass = (href: string) =>
    `flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
      pathname === href
        ? 'bg-white/20 text-white'
        : 'text-green-100 hover:text-white hover:bg-white/10'
    }`;

  const mobileLinkClass = (href: string) =>
    `flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors rounded-xl ${
      pathname === href
        ? 'bg-green-50 text-green-800'
        : 'text-gray-700 hover:bg-gray-50'
    }`;

  const authedLinks = [
    { href: '/', label: 'Home', icon: <Home size={15} /> },
    { href: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={15} /> },
    { href: '/crops', label: 'Crops', icon: <Sprout size={15} /> },
    { href: '/profile', label: 'Profile', icon: <UserCircle size={15} /> },
  ];

  const guestLinks = [
    { href: '/', label: 'Home', icon: <Home size={15} /> },
    { href: '/login', label: 'Login', icon: <LogIn size={15} /> },
    { href: '/register', label: 'Register', icon: <UserPlus size={15} /> },
  ];

  const links = session ? authedLinks : guestLinks;

  return (
    <header className="bg-gradient-to-r from-green-900 to-green-700 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-full overflow-hidden bg-white/10 p-0.5 shrink-0">
              <Image src="/images/logo.png" alt="AgriShield" fill className="object-contain" />
            </div>
            <div className="hidden sm:block">
              <div className="text-white font-bold text-lg leading-none">AgriShield</div>
              <div className="text-green-200 text-xs">Smart Today, Secure Tomorrow</div>
            </div>
            <div className="sm:hidden text-white font-bold text-lg">AgriShield</div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {links.map(l => (
              <Link key={l.href} href={l.href} className={linkClass(l.href)}>
                {l.icon}{l.label}
              </Link>
            ))}
            {session && (
              <button
                onClick={() => signOut({ callbackUrl: '/' })}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium text-green-100 hover:text-white hover:bg-white/10 transition-colors ml-1"
              >
                <LogOut size={15} /> Logout
              </button>
            )}
          </nav>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-green-600 shadow-xl">
          <div className="max-w-7xl mx-auto px-4 py-3 space-y-1">
            {links.map(l => (
              <Link
                key={l.href}
                href={l.href}
                className={mobileLinkClass(l.href)}
                onClick={() => setMenuOpen(false)}
              >
                {l.icon}{l.label}
              </Link>
            ))}
            {session && (
              <>
                <div className="border-t border-gray-100 my-2" />
                <div className="px-4 py-2 text-xs text-gray-400">
                  Signed in as <span className="font-medium text-gray-600">{session.user?.name}</span>
                </div>
                <button
                  onClick={() => { setMenuOpen(false); signOut({ callbackUrl: '/' }); }}
                  className="flex items-center gap-2 w-full px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                >
                  <LogOut size={15} /> Logout
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
