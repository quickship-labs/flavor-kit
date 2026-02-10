import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getNutritionToolBySlug, getAllNutritionToolSlugs } from '@/data/nutrition';
import { generateSEO } from '@/lib/seo';
import AdSense from '@/components/AdSense';
import NutritionCalculator from '@/components/NutritionCalculator';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllNutritionToolSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getNutritionToolBySlug(slug);
  if (!tool) {
    return generateSEO({ title: 'Not Found', description: 'Tool not found.', path: `/nutrition/${slug}` });
  }
  return generateSEO({
    title: `${tool.title} - Free Online Calculator`,
    description: tool.description,
    keywords: [tool.title.toLowerCase(), 'nutrition calculator', 'health calculator'],
    path: `/nutrition/${tool.slug}`,
  });
}

export default async function NutritionToolPage({ params }: PageProps) {
  const { slug } = await params;
  const tool = getNutritionToolBySlug(slug);
  if (!tool) notFound();

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link href="/nutrition" className="text-primary-600 hover:text-primary-800 text-sm mb-4 inline-block">&larr; All Nutrition Tools</Link>

      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{tool.title}</h1>
      <p className="text-lg text-gray-600 mb-8">{tool.description}</p>

      {tool.inputs.length > 0 && <NutritionCalculator slug={tool.slug} inputs={tool.inputs} />}

      <AdSense />

      <div className="mt-8 bg-orange-50 rounded-xl p-6 border border-orange-100">
        <h2 className="text-xl font-bold text-gray-900 mb-3">Key Information</h2>
        <ul className="space-y-2">
          {tool.tips.map((tip, i) => (
            <li key={i} className="flex items-start gap-2 text-gray-700">
              <span className="text-primary-500 mt-1">&#8226;</span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>

      {tool.relatedSlugs.length > 0 && (
        <div className="mt-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Related Calculators</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {tool.relatedSlugs.map((rs) => {
              const related = getNutritionToolBySlug(rs);
              if (!related) return null;
              return (
                <Link key={rs} href={`/nutrition/${rs}`} className="bg-white rounded-lg p-4 shadow-sm border border-orange-100 hover:shadow-md hover:border-primary-300 transition-all">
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
