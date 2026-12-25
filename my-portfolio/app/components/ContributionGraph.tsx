import { getContributionCalendar } from "app/lib/github";
import { summarizeCalendar } from "app/lib/contributions";
import { ShippingPanel } from "./ShippingPanel";

const PANEL = "rounded-2xl bg-surface p-4 sm:p-6";

export async function ContributionGraph({ login }: { login: string }) {
  const calendar = await getContributionCalendar(login);

  if (!calendar) {
    return <p className="text-[15px] text-mute">couldn&apos;t load the graph right now.</p>;
  }

  return (
    <div className={PANEL}>
      <ShippingPanel calendar={calendar} summary={summarizeCalendar(calendar)} />
    </div>
  );
}

export function ContributionGraphSkeleton() {
  return (
    <div aria-hidden className={PANEL}>
      <div className="mb-6 grid grid-cols-2 gap-5 sm:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="py-1">
            <span className="block text-[28px] leading-tight">&nbsp;</span>
            <span className="block text-[13px]">&nbsp;</span>
            <span className="block text-[13px]">&nbsp;</span>
          </div>
        ))}
      </div>
      <div className="pb-1">
        <div className="h-[82px] w-full bg-line sm:aspect-[692/104] sm:h-auto" />
      </div>
    </div>
  );
}
