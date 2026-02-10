import Link from 'next/link';
import AdSense from '@/components/AdSense';
import { conversions, getConversionsByCategory } from '@/data/conversions';

const categories = [
  { key: 'volume' as const, label: 'Volume', icon: '🥤' },
  { key: 'weight' as const, label: 'Weight', icon: '⚖️' },
  { key: 'temperature' as const, label: 'Temperature', icon: '🌡️' },
  { key: 'special' as const, label: 'Special Conversions', icon: '🔧' },
];

export default function ConverterPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Kitchen Unit Converter</h1>
      <p className="text-lg text-gray-600 mb-10 max-w-3xl">
        Convert between cups, grams, tablespoons, ounces, Fahrenheit, Celsius, and more. Accurate cooking measurement conversions for every recipe.
      </p>

      {categories.map((cat) => {
        const items = getConversionsByCategory(cat.key);
        if (items.length === 0) return null;
        return (
          <div key={cat.key} className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{cat.icon} {cat.label} Conversions</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {items.map((conv) => (
                <Link
                  key={conv.slug}
                  href={`/converter/${conv.slug}`}
                  className="bg-white rounded-lg p-4 shadow-sm border border-orange-100 hover:shadow-md hover:border-primary-300 transition-all"
                >
                  <h3 className="font-semibold text-gray-900 hover:text-primary-700">{conv.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">{conv.fromUnit} → {conv.toUnit}</p>
                </Link>
              ))}
            </div>
          </div>
        );
      })}

      <AdSense />

      <div className="mt-12 bg-white rounded-xl p-8 shadow-sm border border-orange-100">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">All {conversions.length} Converters</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
          {conversions.map((conv) => (
            <Link
              key={conv.slug}
              href={`/converter/${conv.slug}`}
              className="text-sm text-primary-700 hover:text-primary-900 hover:underline py-1"
            >
              {conv.title}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
