import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Seasonal Produce Guide - What\'s in Season',
    template: '%s | FlavorKit',
  },
};

export default function SeasonalLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
