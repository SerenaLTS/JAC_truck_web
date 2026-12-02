const features = [
  {
    icon: '/images/safety/braking.png',
    title: 'Autonomous Emergency Braking System (AEBS)',
  },
  {
    icon: '/images/safety/lane.png',
    title: 'Lane Departure Warning System (LDWS)',
  },
  { icon: '/images/safety/cruise.png', title: 'Cruise Control' },
  { icon: '/images/safety/360-vision.png', title: '360 Degree Vision' },
  { icon: '/images/safety/airbags.png', title: 'Dual Airbags' },
  { icon: '/images/safety/hill-start.png', title: 'Hill Start Assist' },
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
        {features.map(({ icon, title }) => (
          <li key={title}>
            <span
              className="truck-safety-icon"
              aria-hidden="true"
              style={{
                maskImage: `url(${icon})`,
                WebkitMaskImage: `url(${icon})`,
              }}
            />
            <h3>{title}</h3>
          </li>
        ))}
      </ul>
    </section>
  );
}
