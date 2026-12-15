import Link from "next/link";
import { CaliWatchWordmark, EudrWatchWordmark, TfffWatchWordmark } from "./BrandMarks";

export const CALI_WATCH_URL = "https://caliwatch.org";
export const EUDR_WATCH_URL = "https://eudrwatch.org";

const ITEM = "flex items-center rounded-full px-2.5 py-2.5";
const LINK = `${ITEM} transition-colors text-theme-base/70 hover:bg-primary-light hover:text-theme-base`;

/**
 * Switch between the three Planet trackers. Same order on every site (EUDR,
 * Cali, TFFF); the current site is the filled pill. Each name is drawn in its
 * own logo face.
 */
export default function SiteSwitch() {
  return (
    <div
      role="group"
      aria-label="Switch site"
      className="inline-flex shrink-0 items-center rounded-full p-0.5 bg-white border border-base-gray"
    >
      <Link href={EUDR_WATCH_URL} target="_blank" rel="noopener noreferrer" title="Open EUDR Watch in a new tab" className={LINK}>
        <EudrWatchWordmark className="h-2.5" />
      </Link>
      <Link href={CALI_WATCH_URL} target="_blank" rel="noopener noreferrer" title="Open Cali Watch in a new tab" className={LINK}>
        <CaliWatchWordmark className="h-2.5" />
      </Link>
      <span aria-current="page" className={`${ITEM} bg-primary-planet-green text-white`}>
        <TfffWatchWordmark className="h-2.5" />
      </span>
    </div>
  );
}
