import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getSeasonBySlug, getAllSeasonSlugs } from '@/data/seasonal-produce';
import { generateSEO } from '@/lib/seo';
import AdSense from '@/components/AdSense';

interface PageProps {
  params: Promise<{ season: string }>;
}

export async function generateStaticParams() {
  return getAllSeasonSlugs().map((season) => ({ season }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { season } = await params;
  const s = getSeasonBySlug(season);
  if (!s) {
    return generateSEO({ title: 'Not Found', description: 'Season not found.', path: `/seasonal/${season}` });
  }
  return generateSEO({
    title: `${s.season} Produce Guide - What's in Season`,
    description: s.description,
    keywords: [`${s.season.toLowerCase()} produce`, 'seasonal vegetables', 'seasonal fruits', "what's in season"],
    path: `/seasonal/${s.slug}`,
  });
}

export default async function SeasonalDetailPage({ params }: PageProps) {
  const { season } = await params;
  const s = getSeasonBySlug(season);
  if (!s) notFound();

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link href="/seasonal" className="text-primary-600 hover:text-primary-800 text-sm mb-4 inline-block">&larr; All Seasons</Link>

      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{s.season} Produce Guide</h1>
      <p className="text-lg text-gray-600 mb-8">{s.description}</p>

      <div className="space-y-4">
        {s.produce.map((item, i) => (
          <div key={i} className="bg-white rounded-xl p-6 shadow-sm border border-orange-100">
            <h2 className="text-lg font-bold text-gray-900 mb-2">{item.name}</h2>
            <p className="text-sm text-primary-700 mb-2">Peak months: {item.peakMonths.join(', ')}</p>
            <p className="text-gray-700 mb-3">{item.benefits}</p>
            <div className="flex flex-wrap gap-2">
              {item.commonUses.map((use, j) => (
                <span key={j} className="bg-orange-50 text-orange-800 text-xs px-2 py-1 rounded">{use}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <AdSense />
    </div>
  );
}
