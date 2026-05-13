'use client';

import Link from 'next/link';
import { useSession, signIn, signOut } from 'next-auth/react';

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-md border-b border-zinc-200 dark:bg-black/70 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
              DressLoop
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-zinc-600 hover:text-emerald-600 transition-colors dark:text-zinc-400 dark:hover:text-emerald-400">Home</Link>
            <Link href="/about" className="text-zinc-600 hover:text-emerald-600 transition-colors dark:text-zinc-400 dark:hover:text-emerald-400">About</Link>
            <Link href="/donations" className="text-zinc-600 hover:text-emerald-600 transition-colors dark:text-zinc-400 dark:hover:text-emerald-400">Browse</Link>
            <Link href="/donate" className="text-zinc-600 hover:text-emerald-600 transition-colors dark:text-zinc-400 dark:hover:text-emerald-400">Donate</Link>
            {session && (
              <Link href="/dashboard" className="text-zinc-600 hover:text-emerald-600 transition-colors dark:text-zinc-400 dark:hover:text-emerald-400 font-bold">Dashboard</Link>
            )}
            <Link href="/contact" className="text-zinc-600 hover:text-emerald-600 transition-colors dark:text-zinc-400 dark:hover:text-emerald-400">Contact</Link>
          </div>
          <div className="flex items-center gap-4">
            {session ? (
              <div className="flex items-center gap-4">
                <div className="hidden sm:block text-right">
                  <p className="text-sm font-bold text-zinc-900 dark:text-white leading-none">{session.user?.name}</p>
                  <button 
                    onClick={() => signOut()}
                    className="text-xs text-zinc-500 hover:text-red-500 transition-colors"
                  >
                    Sign out
                  </button>
                </div>
                {session.user?.image && (
                  <img src={session.user.image} alt="Avatar" className="w-10 h-10 rounded-full border-2 border-emerald-500 shadow-sm" />
                )}
              </div>
            ) : (
              <button 
                onClick={() => signIn('google')}
                className="bg-emerald-600 text-white px-6 py-2 rounded-full font-medium hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20 active:scale-95"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
