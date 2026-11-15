import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  metadataBase: new URL(
    'https://jac-fleet-home-demo.fine-leaf-7000.chatgpt.site',
  ),
  title: 'JAC Trucks Australia | N45EV / N65EV',
  description:
    'Explore JAC Trucks N45EV and N65EV, assurance and fleet enquiries. Frontend website preview.',
  openGraph: {
    title: 'JAC Trucks Australia',
    description: 'N45EV / N65EV · Fleet evaluation · Expression of interest',
    images: [],
  },
  twitter: {
    card: 'summary',
    title: 'JAC Trucks Australia',
    description: 'Explore the electric truck range.',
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
      <body>{children}</body>
    </html>
  );
}
