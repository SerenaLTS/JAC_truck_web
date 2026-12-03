import { EnquiryForm } from '@/app/contact/contact-form';

export function TruckEnquiryPanel() {
  return (
    <section id="request-conversation" className="truck-page-enquiry" aria-label="Contact JAC Trucks">
      <div className="truck-page-enquiry-inner">
        <EnquiryForm
          kind="eoi"
          topic=""
          title="Request a Conversation."
          showIntro={false}
        />
      </div>
    </section>
  );
}
