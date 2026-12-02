import { TruckHistoryPanel } from '@/components/trucks/history-panel';
import { TruckHeroCarousel } from '@/components/trucks/hero-carousel';
import { TruckContactPanel } from '@/components/trucks/contact-panel';
import { TruckSupportPanel } from '@/components/trucks/support-panel';
import { TruckShell } from '@/components/trucks/shell';
export default function Home() {
  return (
    <TruckShell contactPanel={<TruckContactPanel />} dockBeforeContact>
      <TruckHeroCarousel />
      <TruckHistoryPanel />
      <TruckSupportPanel />
    </TruckShell>
  );
}
