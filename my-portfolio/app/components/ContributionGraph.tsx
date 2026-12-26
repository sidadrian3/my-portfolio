import { getContributionCalendar } from "app/lib/github";
import { summarizeCalendar } from "app/lib/contributions";
import { ShippingPanel } from "./ShippingPanel";

export async function ContributionGraph({ login }: { login: string }) {
  const calendar = await getContributionCalendar(login);

  if (!calendar) {
    return <p className="text-[15px] text-mute">couldn&apos;t load the graph right now.</p>;
  }

  return (
    <div className="rounded-2xl bg-surface p-4 sm:p-6">
      <ShippingPanel calendar={calendar} summary={summarizeCalendar(calendar)} />
    </div>
  );
}
