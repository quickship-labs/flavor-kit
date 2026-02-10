import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Kitchen Unit Converter - Cooking Measurement Conversions',
    template: '%s | FlavorKit',
  },
};

export default function ConverterLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
