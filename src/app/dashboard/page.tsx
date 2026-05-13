'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import DonationCard from '@/components/DonationCard';

interface Donation {
  id: number;
  clothingType: string;
  size: string;
  condition: string;
  location: string;
  image: string;
  description: string;
  createdAt: string;
}

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/donate'); // Or a login page
    }

    if (status === 'authenticated') {
      const fetchUserDonations = async () => {
        try {
          const response = await fetch('/api/user/donations');
          if (!response.ok) throw new Error('Failed to fetch donations');
          const data = await response.json();
          setDonations(data);
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
        }
      };
      fetchUserDonations();
    }
  }, [status, router]);

  if (status === 'loading' || (status === 'authenticated' && loading)) {
    return (
      <div className="min-h-screen flex flex-col bg-white dark:bg-black">
        <Navbar />
        <main className="flex-grow flex items-center justify-center">
          <div className="animate-spin h-12 w-12 border-4 border-emerald-500 border-t-transparent rounded-full"></div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-black">
      <Navbar />

      <main className="flex-grow pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-4xl font-extrabold text-zinc-900 dark:text-white mb-2">
                User <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">Dashboard</span>
              </h1>
              <p className="text-zinc-600 dark:text-zinc-400">
                Welcome back, {session?.user?.name}. Here is an overview of your donations.
              </p>
            </div>
            <div className="bg-emerald-50 dark:bg-emerald-900/20 px-6 py-4 rounded-2xl border border-emerald-100 dark:border-emerald-800">
              <p className="text-sm font-bold text-emerald-800 dark:text-emerald-400 uppercase tracking-wider mb-1">Total Impact</p>
              <p className="text-3xl font-black text-emerald-900 dark:text-white">{donations.length} <span className="text-lg font-normal text-emerald-600">Items Donated</span></p>
            </div>
          </div>

          {donations.length === 0 ? (
            <div className="text-center py-20 bg-zinc-50 dark:bg-zinc-900/50 rounded-3xl border border-dashed border-zinc-200 dark:border-zinc-800">
              <div className="w-20 h-20 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-6 text-zinc-400">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" /></svg>
              </div>
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">No donations yet</h3>
              <p className="text-zinc-600 dark:text-zinc-400 mb-8">Ready to give your clothes a second life?</p>
              <a href="/donate" className="bg-emerald-600 text-white px-8 py-3 rounded-full font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20">
                Start Your First Donation
              </a>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {donations.map((donation) => (
                <div key={donation.id} className="relative">
                  <DonationCard donation={donation as any} />
                  <div className="absolute top-4 right-4">
                    <span className="bg-white/90 backdrop-blur-sm dark:bg-black/90 px-3 py-1 rounded-full text-[10px] font-black uppercase text-zinc-500 shadow-sm border border-zinc-200 dark:border-zinc-800">
                      ID: #{donation.id.toString().slice(-4)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
