import { CopyEmailButton } from "./CopyEmailButton";
import { EmailButton } from "./EmailButton";

export function SayHi({ email }: { email: string }) {
  return (
    <div className="rounded-2xl bg-surface px-4 pb-2 pt-4 sm:px-5 sm:pb-4">
      <p className="text-pretty text-xl text-ink">
        got a role, a project, or a good steak place? say hi.
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1">
        <EmailButton email={email} />
        <div className="flex min-w-0 basis-full items-center justify-between gap-x-2 sm:grow sm:basis-0">
          <a
            href={`mailto:${email}`}
            className="flex min-h-11 items-center break-all text-base font-[550] tracking-[-0.01em] text-ink underline-offset-4 hover:underline"
          >
            {email}
          </a>
          <CopyEmailButton email={email} />
        </div>
      </div>
    </div>
  );
}
