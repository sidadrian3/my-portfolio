import { socialLinks } from "app/config";
import { getContributionCalendar } from "app/lib/github";
import { summarizeCalendar } from "app/lib/contributions";
import { ShippingPanel } from "./ShippingPanel";

export async function ContributionGraph({ login }: { login: string }) {
  const calendar = await getContributionCalendar(login);

  if (!calendar) {
    return (
      <p className="text-[15px] text-mute">
        Couldn&apos;t load the graph right now.{" "}
        <a
          href={socialLinks.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center text-ink underline underline-offset-4"
        >
          It&apos;s all on GitHub ↗
        </a>
      </p>
    );
  }

  return (
    <div className="rounded-2xl bg-surface p-4 sm:p-6">
      <ShippingPanel calendar={calendar} summary={summarizeCalendar(calendar)} />
    </div>
  );
}
