import { Radar, Route, Gauge, View, ShieldCheck, Mountain } from 'lucide-react';

const features = [
  { icon: Radar, title: 'Autonomous Emergency Braking System (AEBS)' },
  { icon: Route, title: 'Lane Departure Warning System (LDWS)' },
  { icon: Gauge, title: 'Cruise Control' },
  { icon: View, title: '360 Degree Vision' },
  { icon: ShieldCheck, title: 'Dual Airbags' },
  { icon: Mountain, title: 'Hill Start Assist' },
];

export function TruckSafetyPanel() {
  return (
    <section
      className="truck-safety-panel"
      aria-labelledby="truck-safety-title"
    >
      <h2 id="truck-safety-title">Safety.</h2>
      <p className="truck-safety-intro">
        The N45EV and N65EV bring together Advanced Driver Assistance Systems
        (ADAS), reversing visibility and passive protection, with dual airbags
        fitted as standard. Radar and camera sensing support the driver, and
        active and passive features work together to help protect the truck crew
        and other road users.
      </p>
      <ul className="truck-safety-features">
        {features.map(({ icon: Icon, title }) => (
          <li key={title}>
            <Icon aria-hidden="true" strokeWidth={1.5} />
            <h3>{title}</h3>
          </li>
        ))}
      </ul>
    </section>
  );
}
