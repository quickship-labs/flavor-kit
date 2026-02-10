import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCookingTimeBySlug, getAllCookingTimeSlugs } from '@/data/cooking-times';
import { generateSEO } from '@/lib/seo';
import AdSense from '@/components/AdSense';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllCookingTimeSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const ct = getCookingTimeBySlug(slug);
  if (!ct) {
    return generateSEO({ title: 'Not Found', description: 'Cooking time not found.', path: `/cooking-time/${slug}` });
  }
  return generateSEO({
    title: `${ct.name} Cooking Time - How Long to Cook ${ct.name}`,
    description: ct.description,
    keywords: [`${ct.name.toLowerCase()} cooking time`, `how long to cook ${ct.name.toLowerCase()}`, `${ct.name.toLowerCase()} temperature`, 'cooking time chart'],
    path: `/cooking-time/${ct.slug}`,
  });
}

export default async function CookingTimeDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const ct = getCookingTimeBySlug(slug);
  if (!ct) notFound();

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link href="/cooking-time" className="text-primary-600 hover:text-primary-800 text-sm mb-4 inline-block">&larr; All Cooking Times</Link>

      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How Long to Cook {ct.name}</h1>
      <p className="text-lg text-gray-600 mb-8">{ct.description}</p>

      {/* Methods */}
      <div className="space-y-6">
        {ct.methods.map((method, i) => (
          <div key={i} className="bg-white rounded-xl p-6 shadow-sm border border-orange-100">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
              <h2 className="text-xl font-bold text-gray-900">{method.method}</h2>
              <div className="flex gap-3">
                <span className="inline-block bg-primary-100 text-primary-800 text-sm font-semibold px-3 py-1 rounded-full">
                  {method.temperature}
                </span>
                <span className="inline-block bg-orange-100 text-orange-800 text-sm font-semibold px-3 py-1 rounded-full">
                  {method.timeRange}
                </span>
              </div>
            </div>

            <p className="text-gray-700 mb-4">{method.instructions}</p>

            {method.doneness.length > 0 && (
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-orange-200">
                      <th className="py-2 pr-4 font-semibold text-gray-700 text-sm">Doneness</th>
                      <th className="py-2 pr-4 font-semibold text-gray-700 text-sm">Internal Temp</th>
                      <th className="py-2 font-semibold text-gray-700 text-sm">Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {method.doneness.map((d, j) => (
                      <tr key={j} className="border-b border-orange-50">
                        <td className="py-2 pr-4 font-medium text-gray-900">{d.level}</td>
                        <td className="py-2 pr-4 text-primary-700 font-semibold">{d.internalTemp}</td>
                        <td className="py-2 text-gray-600">{d.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ))}
      </div>

      <AdSense />

      {/* Tips */}
      <div className="mt-8 bg-orange-50 rounded-xl p-6 border border-orange-100">
        <h2 className="text-xl font-bold text-gray-900 mb-3">Tips for Cooking {ct.name}</h2>
        <ul className="space-y-2">
          {ct.tips.map((tip, i) => (
            <li key={i} className="flex items-start gap-2 text-gray-700">
              <span className="text-primary-500 mt-1">&#8226;</span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Related */}
      {ct.relatedSlugs.length > 0 && (
        <div className="mt-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Related Cooking Times</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {ct.relatedSlugs.map((rs) => {
              const related = getCookingTimeBySlug(rs);
              if (!related) return null;
              return (
                <Link
                  key={rs}
                  href={`/cooking-time/${rs}`}
                  className="bg-white rounded-lg p-4 shadow-sm border border-orange-100 hover:shadow-md hover:border-primary-300 transition-all"
                >
                  <h3 className="font-semibold text-gray-900">{related.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{related.methods.length} methods</p>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
