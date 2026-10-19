import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  metadataBase: new URL(
    'https://jac-fleet-home-demo.fine-leaf-7000.chatgpt.site',
  ),
  title: 'JAC Motors | Drive Your Business Further',
  description:
    'Explore the JAC range and discover a fleet solution built around your business. Homepage concept demo.',
  openGraph: {
    images: ['/images/hero-fleet-desktop.webp'],
    title: 'JAC Motors | Drive Your Business Further',
    description: 'A working partner for every day. Explore the JAC fleet.',
  },
  twitter: {
    images: ['/images/hero-fleet-desktop.webp'],
    card: 'summary_large_image',
    title: 'JAC Motors | Drive Your Business Further',
    description: 'A working partner for every day. Explore the JAC fleet.',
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
