import Link from 'next/link';
import AdSense from '@/components/AdSense';
import { cookingTimes, getCookingTimesByCategory } from '@/data/cooking-times';

const categories = [
  { key: 'poultry' as const, label: 'Poultry', icon: '🍗' },
  { key: 'beef' as const, label: 'Beef', icon: '🥩' },
  { key: 'pork' as const, label: 'Pork', icon: '🥓' },
  { key: 'seafood' as const, label: 'Seafood', icon: '🐟' },
  { key: 'sides' as const, label: 'Sides & Staples', icon: '🥔' },
];

export default function CookingTimePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Cooking Time Calculator</h1>
      <p className="text-lg text-gray-600 mb-10 max-w-3xl">
        Exact cooking times, temperatures, and methods for {cookingTimes.length} common foods. Never overcook or undercook again.
      </p>

      {categories.map((cat) => {
        const items = getCookingTimesByCategory(cat.key);
        if (items.length === 0) return null;
        return (
          <div key={cat.key} className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{cat.icon} {cat.label}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {items.map((ct) => (
                <Link
                  key={ct.slug}
                  href={`/cooking-time/${ct.slug}`}
                  className="bg-white rounded-lg p-4 shadow-sm border border-orange-100 hover:shadow-md hover:border-primary-300 transition-all"
                >
                  <h3 className="font-semibold text-gray-900">{ct.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{ct.methods.length} cooking methods</p>
                </Link>
              ))}
            </div>
          </div>
        );
      })}

      <AdSense />
    </div>
  );
}
