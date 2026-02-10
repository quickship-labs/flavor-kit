import Link from 'next/link';
import AdSense from '@/components/AdSense';
import { nutritionTools } from '@/data/nutrition';

export default function NutritionPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Nutrition Calculators</h1>
      <p className="text-lg text-gray-600 mb-10 max-w-3xl">
        Free nutrition tools to help you track calories, calculate macros, and understand your daily energy needs.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {nutritionTools.map((tool) => (
          <Link
            key={tool.slug}
            href={`/nutrition/${tool.slug}`}
            className="bg-white rounded-xl p-6 shadow-sm border border-orange-100 hover:shadow-md hover:border-primary-300 transition-all group"
          >
            <h2 className="text-lg font-semibold text-gray-900 group-hover:text-primary-700 transition-colors mb-2">{tool.title}</h2>
            <p className="text-sm text-gray-600">{tool.description.substring(0, 100)}...</p>
          </Link>
        ))}
      </div>

      <AdSense />
    </div>
  );
}
