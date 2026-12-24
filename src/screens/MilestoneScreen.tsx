import { Ingot, type Level } from '@/components/Ingot';

/** The vault with its reward marks, as on the Gold Vault page */
export function MilestoneScreen({ levels = [75], sub = true }: { levels?: Level[]; sub?: boolean }) {
  return (
    <div className="scr-marks">
      <div className="scr-marks__kicker">Gold Vault</div>
      <div className="scr-marks__title">Ingot 3 of 5</div>
      <Ingot levels={levels} sizes="320px" />
      <div className="scr-marks__line">720 of 1,000 gold</div>
      {sub && <div className="scr-marks__sub">1 more visit to your reward</div>}
      <div className="scr-marks__row"><span>25%</span><span>50%</span><span>75%</span></div>
    </div>
  );
}
