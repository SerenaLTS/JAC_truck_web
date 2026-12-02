import { UsersRound, KeyRound, ClipboardCheck } from 'lucide-react';

const services = [
  {
    icon: UsersRound,
    title: 'LOCAL TEAM',
    description:
      'Australian-based JAC Trucks specialists start with how your business runs, then work out where the truck fits.',
  },
  {
    icon: KeyRound,
    title: 'EARLY LOANS AND FLEET EVALUATIONS',
    description:
      'Arranged directly with the team, starting with how your operation runs.',
  },
  {
    icon: ClipboardCheck,
    title: 'WHOLE-TEAM ONBOARDING',
    description:
      'Drivers, fleet teams and workshops are part of the conversation from the start.',
  },
];

export function TruckSupportPanel() {
  return (
    <section
      className="truck-support-panel"
      aria-labelledby="truck-support-title"
    >
      <div className="truck-support-inner">
        <h2 id="truck-support-title">
          Support starts with the first conversation.
        </h2>
        <p className="truck-support-intro">
          The JAC Trucks Australia team is here to keep your fleet moving, not
          just at the sale.
        </p>
        <dl className="truck-support-services">
          {services.map(({ icon: Icon, title, description }) => (
            <div className="truck-support-row" key={title}>
              <dt>
                <Icon aria-hidden="true" strokeWidth={1.7} />
                <span>{title}</span>
              </dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
