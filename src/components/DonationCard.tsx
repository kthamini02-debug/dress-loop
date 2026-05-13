import Image from 'next/image';

interface Donation {
  id: number;
  clothingType: string;
  size: string;
  condition: string;
  location: string;
  image: string;
  description: string;
}

export default function DonationCard({ donation }: { donation: Donation }) {
  const conditionColors: Record<string, string> = {
    'New': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    'Like New': 'bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400',
    'Good': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    'Fair': 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-400',
  };

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-100 dark:border-zinc-800 hover:shadow-xl hover:shadow-emerald-600/5 transition-all group flex flex-col h-full">
      <div className="relative h-64 overflow-hidden">
        <Image
          src={donation.image}
          alt={donation.clothingType}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm ${conditionColors[donation.condition] || 'bg-zinc-100 text-zinc-700'}`}>
            {donation.condition}
          </span>
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-1 group-hover:text-emerald-600 transition-colors">
              {donation.clothingType}
            </h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {donation.location}
            </p>
          </div>
          <span className="bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 px-3 py-1 rounded-lg text-sm font-bold border border-zinc-200 dark:border-zinc-700">
            {donation.size}
          </span>
        </div>
        
        <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed mb-6 line-clamp-2">
          {donation.description}
        </p>
        
        <div className="mt-auto">
          <button className="w-full py-3 rounded-xl font-bold text-sm bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-700 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all active:scale-95">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}
