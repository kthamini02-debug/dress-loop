import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
          <div className="mb-12 lg:mb-0">
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-zinc-900 dark:text-white mb-6 leading-tight">
              Give Your Clothes a <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">Second Life</span>
            </h1>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-10 max-w-lg leading-relaxed">
              Join our community of donors and help those in need by sharing your gently used dresses. Together, we can promote sustainable fashion and make a difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/donate">
                <button className="bg-emerald-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-600/20 active:scale-95">
                  Start Donating
                </button>
              </Link>
              <Link href="/about">
                <button className="bg-white text-zinc-900 border border-zinc-200 px-8 py-4 rounded-full font-bold text-lg hover:bg-zinc-50 transition-all dark:bg-zinc-900 dark:text-white dark:border-zinc-800 dark:hover:bg-zinc-800 active:scale-95">
                  Learn More
                </button>
              </Link>
            </div>
            <div className="mt-12 flex items-center gap-4 text-sm text-zinc-500 dark:text-zinc-400">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-zinc-200 dark:border-zinc-900 flex items-center justify-center overflow-hidden">
                    <div className={`w-full h-full bg-emerald-${i * 100 + 200}`} />
                  </div>
                ))}
              </div>
              <p><span className="font-bold text-zinc-900 dark:text-white">2k+</span> people already joined</p>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-3xl blur-2xl opacity-20 animate-pulse"></div>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800">
              <Image
                src="/hero.png"
                alt="Beautiful collection of dresses"
                width={800}
                height={600}
                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                priority
              />
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl"></div>
    </section>
  );
}
