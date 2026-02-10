import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getMeasurementChartBySlug, getAllMeasurementSlugs } from '@/data/measurements';
import { generateSEO } from '@/lib/seo';
import AdSense from '@/components/AdSense';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllMeasurementSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const chart = getMeasurementChartBySlug(slug);
  if (!chart) {
    return generateSEO({ title: 'Not Found', description: 'Chart not found.', path: `/measurements/${slug}` });
  }
  return generateSEO({
    title: chart.title,
    description: chart.description,
    keywords: [chart.title.toLowerCase(), 'kitchen measurements', 'cooking chart', 'reference guide'],
    path: `/measurements/${chart.slug}`,
  });
}

export default async function MeasurementChartPage({ params }: PageProps) {
  const { slug } = await params;
  const chart = getMeasurementChartBySlug(slug);
  if (!chart) notFound();

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link href="/measurements" className="text-primary-600 hover:text-primary-800 text-sm mb-4 inline-block">&larr; All Charts</Link>

      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{chart.title}</h1>
      <p className="text-lg text-gray-600 mb-8">{chart.description}</p>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-orange-100 overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b-2 border-orange-200">
              <th className="py-3 pr-4 font-semibold text-gray-700">Item</th>
              <th className="py-3 pr-4 font-semibold text-gray-700">Equivalent</th>
              {chart.items.some((item) => item.notes) && <th className="py-3 font-semibold text-gray-700">Notes</th>}
            </tr>
          </thead>
          <tbody>
            {chart.items.map((item, i) => (
              <tr key={i} className="border-b border-orange-50">
                <td className="py-3 pr-4 font-medium text-gray-900">{item.label}</td>
                <td className="py-3 pr-4 font-semibold text-primary-700">{item.value}</td>
                {chart.items.some((it) => it.notes) && <td className="py-3 text-sm text-gray-500">{item.notes || ''}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AdSense />

      <div className="mt-8 bg-orange-50 rounded-xl p-6 border border-orange-100">
        <h2 className="text-xl font-bold text-gray-900 mb-3">Tips</h2>
        <ul className="space-y-2">
          {chart.tips.map((tip, i) => (
            <li key={i} className="flex items-start gap-2 text-gray-700">
              <span className="text-primary-500 mt-1">&#8226;</span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>

      {chart.relatedSlugs.length > 0 && (
        <div className="mt-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Related Charts</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {chart.relatedSlugs.map((rs) => {
              const related = getMeasurementChartBySlug(rs);
              if (!related) return null;
              return (
                <Link key={rs} href={`/measurements/${rs}`} className="bg-white rounded-lg p-4 shadow-sm border border-orange-100 hover:shadow-md hover:border-primary-300 transition-all">
                  <h3 className="font-semibold text-gray-900">{related.title}</h3>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
