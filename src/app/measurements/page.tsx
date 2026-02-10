import Link from 'next/link';
import AdSense from '@/components/AdSense';
import { measurementCharts } from '@/data/measurements';

export default function MeasurementsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Kitchen Measurement Charts</h1>
      <p className="text-lg text-gray-600 mb-10 max-w-3xl">
        Essential kitchen reference charts: equivalents, abbreviations, produce yields, can sizes, pan volumes, and serving size guides.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {measurementCharts.map((chart) => (
          <Link
            key={chart.slug}
            href={`/measurements/${chart.slug}`}
            className="bg-white rounded-xl p-6 shadow-sm border border-orange-100 hover:shadow-md hover:border-primary-300 transition-all group"
          >
            <h2 className="text-lg font-semibold text-gray-900 group-hover:text-primary-700 transition-colors mb-2">{chart.title}</h2>
            <p className="text-sm text-gray-600">{chart.description}</p>
            <p className="text-xs text-primary-600 mt-3">{chart.items.length} entries &rarr;</p>
          </Link>
        ))}
      </div>

      <AdSense />
    </div>
  );
}
