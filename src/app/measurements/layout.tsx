import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Kitchen Measurement Charts & Guides',
    template: '%s | FlavorKit',
  },
};

export default function MeasurementsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
