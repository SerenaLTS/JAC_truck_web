import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  metadataBase: new URL(
    'https://jac-fleet-home-demo.fine-leaf-7000.chatgpt.site',
  ),
  title: 'JAC Trucks Australia | N45EV / N65EV',
  description:
    'Explore JAC Trucks N45EV / N65EV, assurance and fleet enquiries. Frontend website preview.',
  openGraph: {
    title: 'JAC Trucks Australia',
    description: 'N45EV / N65EV · Fleet evaluation · Expression of interest',
    images: [],
  },
  twitter: {
    card: 'summary',
    title: 'JAC Trucks Australia',
    description: 'Explore the N45EV / N65EV electric truck.',
    images: [],
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {['Regular', 'Medium', 'SemiBold'].map((weight) => (
          <link
            key={weight}
            rel="preload"
            href={`/fonts/Montserrat-${weight}.woff2`}
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          />
        ))}
      </head>
      <body>{children}</body>
    </html>
  );
}
