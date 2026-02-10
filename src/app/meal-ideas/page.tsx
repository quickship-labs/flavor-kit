import Link from 'next/link';
import AdSense from '@/components/AdSense';
import { mealCategories } from '@/data/meal-ideas';

export default function MealIdeasPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Meal Ideas</h1>
      <p className="text-lg text-gray-600 mb-10 max-w-3xl">
        Not sure what to cook? Browse {mealCategories.length} categories of dinner ideas — from quick weeknight meals to gourmet date night dinners.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {mealCategories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/meal-ideas/${cat.slug}`}
            className="bg-white rounded-xl p-6 shadow-sm border border-orange-100 hover:shadow-md hover:border-primary-300 transition-all group"
          >
            <div className="text-3xl mb-3">{cat.icon}</div>
            <h2 className="text-lg font-semibold text-gray-900 group-hover:text-primary-700 transition-colors mb-2">{cat.title}</h2>
            <p className="text-sm text-gray-600">{cat.description}</p>
            <p className="text-xs text-primary-600 mt-3">{cat.mealIdeas.length} ideas &rarr;</p>
          </Link>
        ))}
      </div>

      <AdSense />
    </div>
  );
}
