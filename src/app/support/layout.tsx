import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Ayuda B2B: registro, pedidos y despacho',
  description: 'Resuelve dudas sobre registro de empresas, precios y stock mayorista, cotizaciones, pedidos, facturas y despachos en J. Devoto.',
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_APP_URL || 'https://www.jdevoto.cl'}/support`,
  },
  robots: { index: true, follow: true },
};

export default function SupportLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
