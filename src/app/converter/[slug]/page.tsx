import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getConversionBySlug, getAllConversionSlugs } from '@/data/conversions';
import { generateSEO } from '@/lib/seo';
import AdSense from '@/components/AdSense';
import ConverterCalculator from '@/components/ConverterCalculator';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllConversionSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const conv = getConversionBySlug(slug);
  if (!conv) {
    return generateSEO({ title: 'Converter Not Found', description: 'This converter was not found.', path: `/converter/${slug}` });
  }
  return generateSEO({
    title: `${conv.title} Converter - Kitchen Conversion Chart`,
    description: conv.description,
    keywords: [conv.title.toLowerCase(), `${conv.fromUnit} to ${conv.toUnit}`, 'kitchen converter', 'cooking conversion'],
    path: `/converter/${conv.slug}`,
  });
}

export default async function ConverterDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const conv = getConversionBySlug(slug);
  if (!conv) notFound();

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link href="/converter" className="text-primary-600 hover:text-primary-800 text-sm mb-4 inline-block">&larr; All Converters</Link>

      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{conv.title} Converter</h1>
      <p className="text-lg text-gray-600 mb-8">{conv.description}</p>

      {(conv.conversionFactor || conv.category === 'temperature') && (
        <ConverterCalculator
          fromUnit={conv.fromUnit}
          toUnit={conv.toUnit}
          conversionFactor={conv.conversionFactor}
          formulaDescription={conv.formulaDescription}
          isTemperature={conv.category === 'temperature'}
        />
      )}

      <AdSense />

      {/* Conversion Chart */}
      <div className="mt-8 bg-white rounded-xl p-6 shadow-sm border border-orange-100">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">{conv.title} Chart</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-orange-200">
                <th className="py-3 pr-4 font-semibold text-gray-700">{conv.fromUnit}</th>
                <th className="py-3 pr-4 font-semibold text-gray-700">{conv.toUnit}</th>
                <th className="py-3 font-semibold text-gray-700">Notes</th>
              </tr>
            </thead>
            <tbody>
              {conv.commonValues.map((row, i) => (
                <tr key={i} className="border-b border-orange-50">
                  <td className="py-3 pr-4 font-medium text-gray-900">{row.from}</td>
                  <td className="py-3 pr-4 font-semibold text-primary-700">{row.to}</td>
                  <td className="py-3 text-sm text-gray-500">{row.label}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Tips */}
      <div className="mt-8 bg-orange-50 rounded-xl p-6 border border-orange-100">
        <h2 className="text-xl font-bold text-gray-900 mb-3">Tips</h2>
        <ul className="space-y-2">
          {conv.tips.map((tip, i) => (
            <li key={i} className="flex items-start gap-2 text-gray-700">
              <span className="text-primary-500 mt-1">&#8226;</span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>

      <AdSense />

      {/* Related Converters */}
      {conv.relatedSlugs.length > 0 && (
        <div className="mt-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Related Converters</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {conv.relatedSlugs.map((rs) => {
              const related = getConversionBySlug(rs);
              if (!related) return null;
              return (
                <Link
                  key={rs}
                  href={`/converter/${rs}`}
                  className="bg-white rounded-lg p-4 shadow-sm border border-orange-100 hover:shadow-md hover:border-primary-300 transition-all"
                >
                  <h3 className="font-semibold text-gray-900">{related.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">{related.fromUnit} → {related.toUnit}</p>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
