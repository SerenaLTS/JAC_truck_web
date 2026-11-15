import type { Metadata } from 'next';
import { Suspense } from 'react';
import { TruckShell, PageHeading } from '@/components/trucks/shell';
import ContactForm from './contact-form';
export const metadata: Metadata = { title: 'Contact | JAC Trucks Australia' };
export default function Contact() {
  return (
    <TruckShell>
      <PageHeading eyebrow="CONTACT JAC TRUCKS" title="How can we help?" />
      <Suspense
        fallback={<p className="truck-loading">Loading enquiry form…</p>}
      >
        <ContactForm />
      </Suspense>
    </TruckShell>
  );
}
