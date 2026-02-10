export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || 'FlavorKit',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://flavor-kit.vercel.app',
  description: 'Free cooking tools: unit converter, food substitutions, cooking time calculator, meal planner, nutrition calculator, seasonal produce guide, and more.',
  adsensePublisherId: process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID || '',
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '',
};
