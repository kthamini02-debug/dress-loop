import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-black">
      <Navbar />
      
      <main className="flex-grow pt-32 pb-20">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="text-center">
            <h1 className="text-4xl lg:text-7xl font-extrabold text-zinc-900 dark:text-white mb-6 leading-tight">
              Our Mission to <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">Close the Loop</span>
            </h1>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto leading-relaxed">
              DressLoop was founded on the belief that every dress has a story and deserves a second chapter. We are building a community that values sustainability, generosity, and the joy of sharing.
            </p>
          </div>
        </section>

        {/* Content Section */}
        <section className="bg-zinc-50 dark:bg-zinc-900/50 py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-6">Why We Do This</h2>
                <div className="space-y-6 text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  <p>
                    The fashion industry is one of the largest polluters in the world. Millions of tons of clothing end up in landfills every year, even when they are still in perfectly good condition.
                  </p>
                  <p>
                    At DressLoop, we aim to change that. By facilitating the donation of dresses, we help extend the life of clothing, reduce waste, and provide beautiful attire to those who might not otherwise have access to it.
                  </p>
                </div>
                <div className="mt-10 grid grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-4xl font-bold text-emerald-600 mb-2">5,000+</h4>
                    <p className="text-sm text-zinc-500 font-bold uppercase tracking-wider">Dresses Donated</p>
                  </div>
                  <div>
                    <h4 className="text-4xl font-bold text-teal-600 mb-2">1,200+</h4>
                    <p className="text-sm text-zinc-500 font-bold uppercase tracking-wider">Active Donors</p>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="absolute -inset-4 bg-emerald-500/20 rounded-3xl blur-2xl"></div>
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800 aspect-square">
                  <Image 
                    src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=600&h=600&auto=format&fit=crop" 
                    alt="Sustainable fashion" 
                    fill
                    sizes="(max-width: 768px) 100vw, 600px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-white text-center mb-16">Our Core Values</h2>
            <div className="grid md:grid-cols-3 gap-12">
              <div className="text-center group">
                <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                </div>
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-4">Empathy</h3>
                <p className="text-zinc-600 dark:text-zinc-400">We care about people and the impact a simple dress can have on someone's confidence and dignity.</p>
              </div>
              <div className="text-center group">
                <div className="w-16 h-16 bg-teal-100 dark:bg-teal-900/30 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>
                </div>
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-4">Sustainability</h3>
                <p className="text-zinc-600 dark:text-zinc-400">Promoting a circular fashion economy is at the heart of everything we do.</p>
              </div>
              <div className="text-center group">
                <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                </div>
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-4">Community</h3>
                <p className="text-zinc-600 dark:text-zinc-400">We thrive through the connections made between our generous donors and those in need.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
