import type { Metadata } from 'next';
import { TruckShell, PageHeading } from '@/components/trucks/shell';

export const metadata: Metadata = { title: 'Terms and Conditions | JAC Trucks Australia' };

const legalContent = [
  "This site is provided as an introduction to JAC Trucks only, based on general information including that provided by third parties. Information given may change and some time may pass before this website can be updated in respect of all information affected. That being so JAC Trucks do not guarantee or warrant that information on this website is accurate or complete and makes no representations or warranties of any kind, express or implied, as to the operation of the site or the information, content or details disclosed on this site.",
  "Except as expressly provided for in writing or as regarded by law, the liability of JAC Trucks arising from the use of this site or the goods and services purchased using this site is specifically excluded and JAC Trucks disclaimers all warranties and any liability for damages of any kind and any liability whether in contract, tort under statute or otherwise for any injury, damage or loss whatsoever. No reliance should be placed on information contained or is to be implied or inferred from this website without checking the details with an authorised officer of JAC Trucks. Specifications and descriptions are provided by manufacturers.",
  "Vehicle Information",
  "The information, pictures, colours, and specifications contained within the JAC Trucks website are presented as a general guide to the products and accessories offered by JAC. Although every effort has been made to ensure that such information is correct and up to date, no warrant is provided that all such information is reliable, complete, accurate or without error. In some cases pictures of overseas models may be shown as a guide. Therefore, JAC Trucks does not accept liability for damages of any kind resulting from the access or use of this site and its contents.",
  "Copyright and Intellectual Property",
  "All text, images and sounds supplied by the manufacturer, third parties or JAC Trucks on this site are subject to Copyright and other intellectual property rights of the manufacturer, suppliers and/or JAC Trucks. All production, designs and design related works and software, including but not limited to website source code, on this site are subject to Copyright and intellectual property rights of JAC Trucks. These materials may not be copied for commercial use or distribution or otherwise modified or reposted to other sites.",
  "Personal & Non Commercial Use Only",
  "Data on this website are provided for your personal and non-commercial use only. You must not, without the written approval of JAC Trucks:",
  "Modify, copy, distribute, transmit, display, perform, reproduce, publish or license any data from this website;",
  "Use or attempt to use any data published on this website to create any web site or publication;",
  "Mirror or frame any data published within this website;",
  "Use any automated process of any sort to query, access or copy any data on this website or generate or compile any document or database based on the data published on this website; or",
  "Transfer or sell any data offered on this website.",
  "Trademark",
  "All Trademarks displayed on this site are subject to the legal rights of JAC Trucks or the other Trademark owners and the unauthorised use of any Trademark displayed on this site is strictly prohibited.",
  "Contracts",
  "This site may only be used for lawful purposes and JAC Trucks reserves the right to deal or refuse to deal with any user. No contract will be made or deemed to be entered into unless confirmed in writing by JAC Trucks."
];
const legalHeadings = new Set(['Vehicle Information', 'Copyright and Intellectual Property', 'Personal & Non Commercial Use Only', 'Trademark', 'Contracts']);

export default function Legal() {
  return (
    <TruckShell>
      <div className="truck-legal-heading">
        <PageHeading eyebrow="INFORMATION" title="Terms and Conditions." />
      </div>
      <section className="truck-editorial truck-legal-copy">
        {legalContent.map((text, index) => legalHeadings.has(text) ? (
          <h2 key={index}>{text}</h2>
        ) : (
          <p key={index}>{text}</p>
        ))}
      </section>
    </TruckShell>
  );
}
