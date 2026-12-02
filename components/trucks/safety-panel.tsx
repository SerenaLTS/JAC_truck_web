import {
  BrakingIcon,
  LaneIcon,
  CruiseIcon,
  VisionIcon,
  AirbagIcon,
  HillIcon,
} from './safety-icons';

const features = [
  { icon: BrakingIcon, title: 'Autonomous Emergency Braking System (AEBS)' },
  { icon: LaneIcon, title: 'Lane Departure Warning System (LDWS)' },
  { icon: CruiseIcon, title: 'Cruise Control' },
  { icon: VisionIcon, title: '360 Degree Vision' },
  { icon: AirbagIcon, title: 'Dual Airbags' },
  { icon: HillIcon, title: 'Hill Start Assist' },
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
            <Icon />
            <h3>{title}</h3>
          </li>
        ))}
      </ul>
    </section>
  );
}
