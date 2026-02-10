import Link from 'next/link';
import AdSense from '@/components/AdSense';
import { seasonalProduce } from '@/data/seasonal-produce';

const seasonIcons: Record<string, string> = { spring: '🌷', summer: '☀️', fall: '🍂', winter: '❄️' };

export default function SeasonalPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Seasonal Produce Guide</h1>
      <p className="text-lg text-gray-600 mb-10 max-w-3xl">
        Discover what fruits and vegetables are in season. Eating seasonally means better flavor, lower prices, and more nutrition.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {seasonalProduce.map((season) => (
          <Link
            key={season.slug}
            href={`/seasonal/${season.slug}`}
            className="bg-white rounded-xl p-6 shadow-sm border border-orange-100 hover:shadow-md hover:border-primary-300 transition-all group"
          >
            <div className="text-4xl mb-3">{seasonIcons[season.slug] || '🌿'}</div>
            <h2 className="text-xl font-semibold text-gray-900 group-hover:text-primary-700 transition-colors mb-2">{season.season}</h2>
            <p className="text-sm text-gray-600">{season.description}</p>
            <p className="text-xs text-primary-600 mt-3">{season.produce.length} items &rarr;</p>
          </Link>
        ))}
      </div>

      <AdSense />
    </div>
  );
}
