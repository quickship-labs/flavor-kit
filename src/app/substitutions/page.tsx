import Link from 'next/link';
import AdSense from '@/components/AdSense';
import { substitutions, getSubstitutionsByCategory } from '@/data/substitutions';

const categories = [
  { key: 'dairy' as const, label: 'Dairy', icon: '🥛' },
  { key: 'eggs' as const, label: 'Eggs', icon: '🥚' },
  { key: 'baking' as const, label: 'Baking', icon: '🧁' },
  { key: 'sweeteners' as const, label: 'Sweeteners', icon: '🍯' },
  { key: 'pantry' as const, label: 'Pantry Staples', icon: '🫙' },
];

export default function SubstitutionsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Food Substitution Guide</h1>
      <p className="text-lg text-gray-600 mb-10 max-w-3xl">
        Run out of an ingredient? Find the perfect substitute with exact ratios, best uses, and expert tips for {substitutions.length} common ingredients.
      </p>

      {categories.map((cat) => {
        const items = getSubstitutionsByCategory(cat.key);
        if (items.length === 0) return null;
        return (
          <div key={cat.key} className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{cat.icon} {cat.label}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {items.map((sub) => (
                <Link
                  key={sub.slug}
                  href={`/substitutions/${sub.slug}`}
                  className="bg-white rounded-lg p-4 shadow-sm border border-orange-100 hover:shadow-md hover:border-primary-300 transition-all"
                >
                  <h3 className="font-semibold text-gray-900">{sub.ingredient} Substitutes</h3>
                  <p className="text-sm text-gray-500 mt-1">{sub.substitutes.length} alternatives</p>
                </Link>
              ))}
            </div>
          </div>
        );
      })}

      <AdSense />

      <div className="mt-12 bg-white rounded-xl p-8 shadow-sm border border-orange-100">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">All {substitutions.length} Substitution Guides</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
          {substitutions.map((sub) => (
            <Link
              key={sub.slug}
              href={`/substitutions/${sub.slug}`}
              className="text-sm text-primary-700 hover:text-primary-900 hover:underline py-1"
            >
              {sub.ingredient}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
