'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import DonateForm from '@/components/DonateForm';
import { useSession, signIn } from 'next-auth/react';

export default function DonatePage() {
  const { data: session, status } = useSession();

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-black">
      <Navbar />
      
      <main className="flex-grow pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left side: Info */}
            <div className="lg:sticky lg:top-32">
              <h1 className="text-4xl lg:text-6xl font-extrabold text-zinc-900 dark:text-white mb-6 leading-tight">
                Make a <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">Difference</span> Today
              </h1>
              <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-10 leading-relaxed">
                Your gently used dresses can bring joy and dignity to someone in need. Fill out the form to start the donation process. We'll handle the matching and logistics for you.
              </p>
              
              <div className="space-y-8">
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-2xl flex items-center justify-center shrink-0">
                    <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-900 dark:text-white">Quality Check</h4>
                    <p className="text-zinc-500 dark:text-zinc-400">Please ensure items are clean and in good wearable condition.</p>
                  </div>
                </div>
                
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 bg-teal-100 dark:bg-teal-900/30 rounded-2xl flex items-center justify-center shrink-0">
                    <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-900 dark:text-white">Local Impact</h4>
                    <p className="text-zinc-500 dark:text-zinc-400">We prioritize matching you with organizations in your local community.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side: Form or Login Prompt */}
            <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-zinc-100 dark:border-zinc-800 shadow-xl shadow-emerald-600/5">
              {status === 'loading' ? (
                <div className="py-20 text-center">
                  <div className="animate-spin h-10 w-10 border-4 border-emerald-500 border-t-transparent rounded-full mx-auto mb-4"></div>
                  <p className="text-zinc-500">Checking authentication...</p>
                </div>
              ) : session ? (
                <DonateForm />
              ) : (
                <div className="py-12 text-center">
                  <div className="w-20 h-20 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 00-2 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                  </div>
                  <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4">Login Required</h3>
                  <p className="text-zinc-600 dark:text-zinc-400 mb-8">Please sign in to your account to submit a donation request.</p>
                  <button 
                    onClick={() => signIn('google')}
                    className="bg-emerald-600 text-white px-8 py-3 rounded-full font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20 active:scale-95"
                  >
                    Sign in with Google
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
