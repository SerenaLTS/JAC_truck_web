import { TruckHistoryPanel } from '@/components/trucks/history-panel';
import { TruckHeroCarousel } from '@/components/trucks/hero-carousel';
import { TruckContactPanel } from '@/components/trucks/contact-panel';
import { TruckRangeCarousel } from '@/components/trucks/range-carousel';
import { TruckShell } from '@/components/trucks/shell';
export default function Home() {
  return (
    <TruckShell contactPanel={<TruckContactPanel />}>
      <TruckHeroCarousel />
      <TruckHistoryPanel />
      <TruckRangeCarousel />
    </TruckShell>
  );
}
