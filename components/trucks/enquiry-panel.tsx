import { EnquiryForm } from '@/app/contact/contact-form';

export function TruckEnquiryPanel() {
  return (
    <section className="truck-page-enquiry" aria-label="Contact JAC Trucks">
      <div className="truck-page-enquiry-inner">
        <p className="eyebrow">CONTACT JAC TRUCKS</p>
        <EnquiryForm kind="eoi" topic="" />
      </div>
    </section>
  );
}
