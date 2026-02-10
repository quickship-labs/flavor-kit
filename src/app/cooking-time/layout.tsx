import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Cooking Time Calculator - How Long to Cook Everything',
    template: '%s | FlavorKit',
  },
};

export default function CookingTimeLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
