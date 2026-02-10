import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getSubstitutionBySlug, getAllSubstitutionSlugs } from '@/data/substitutions';
import { generateSEO } from '@/lib/seo';
import AdSense from '@/components/AdSense';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllSubstitutionSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const sub = getSubstitutionBySlug(slug);
  if (!sub) {
    return generateSEO({ title: 'Not Found', description: 'Substitution not found.', path: `/substitutions/${slug}` });
  }
  return generateSEO({
    title: `${sub.ingredient} Substitute - Best Replacements for ${sub.ingredient}`,
    description: sub.description,
    keywords: [`${sub.ingredient.toLowerCase()} substitute`, `${sub.ingredient.toLowerCase()} replacement`, 'food substitution', 'cooking alternative'],
    path: `/substitutions/${sub.slug}`,
  });
}

export default async function SubstitutionDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const sub = getSubstitutionBySlug(slug);
  if (!sub) notFound();

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link href="/substitutions" className="text-primary-600 hover:text-primary-800 text-sm mb-4 inline-block">&larr; All Substitutions</Link>

      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{sub.ingredient} Substitutes</h1>
      <p className="text-lg text-gray-600 mb-8">{sub.description}</p>

      {/* Substitutes */}
      <div className="space-y-4">
        {sub.substitutes.map((alt, i) => (
          <div key={i} className="bg-white rounded-xl p-6 shadow-sm border border-orange-100">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
              <h2 className="text-xl font-bold text-gray-900">{i + 1}. {alt.name}</h2>
              <span className="inline-block bg-primary-100 text-primary-800 text-sm font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                {alt.ratio}
              </span>
            </div>
            <p className="text-gray-700 mb-3">{alt.notes}</p>
            <div className="flex flex-wrap gap-2">
              {alt.bestFor.map((use, j) => (
                <span key={j} className="bg-orange-50 text-orange-800 text-xs px-2 py-1 rounded">
                  {use}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <AdSense />

      {/* Tips */}
      <div className="mt-8 bg-orange-50 rounded-xl p-6 border border-orange-100">
        <h2 className="text-xl font-bold text-gray-900 mb-3">Tips for Substituting {sub.ingredient}</h2>
        <ul className="space-y-2">
          {sub.tips.map((tip, i) => (
            <li key={i} className="flex items-start gap-2 text-gray-700">
              <span className="text-primary-500 mt-1">&#8226;</span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Related */}
      {sub.relatedSlugs.length > 0 && (
        <div className="mt-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Related Substitutions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {sub.relatedSlugs.map((rs) => {
              const related = getSubstitutionBySlug(rs);
              if (!related) return null;
              return (
                <Link
                  key={rs}
                  href={`/substitutions/${rs}`}
                  className="bg-white rounded-lg p-4 shadow-sm border border-orange-100 hover:shadow-md hover:border-primary-300 transition-all"
                >
                  <h3 className="font-semibold text-gray-900">{related.ingredient} Substitutes</h3>
                  <p className="text-sm text-gray-500 mt-1">{related.substitutes.length} alternatives</p>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
