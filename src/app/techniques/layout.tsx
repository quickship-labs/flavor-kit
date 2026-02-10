import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Cooking Techniques Guide - Essential Methods',
    template: '%s | FlavorKit',
  },
};

export default function TechniquesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
