import type { Metadata } from 'next';
import { Suspense } from 'react';
import { TruckShell } from '@/components/trucks/shell';
import ContactForm from './contact-form';
export const metadata: Metadata = { title: 'Contact | JAC Trucks Australia' };
export default function Contact() {
  return (
    <TruckShell>
      <header className="truck-page-heading">
        <h1>Contact JAC Trucks.</h1>
      </header>
      <Suspense
        fallback={<p className="truck-loading">Loading enquiry form…</p>}
      >
        <ContactForm />
      </Suspense>
    </TruckShell>
  );
}
