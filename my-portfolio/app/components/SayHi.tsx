import { CopyEmailButton } from "./CopyEmailButton";

export function SayHi({ email }: { email: string }) {
  return (
    <div className="rounded-2xl bg-surface px-4 pb-2 pt-4 sm:px-5">
      <p className="text-[15px] text-mute">
        got a role, a project, or a good steak place? say hi.
      </p>
      <div className="mt-1.5 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3">
        <a
          href={`mailto:${email}`}
          className="flex min-h-11 items-center justify-self-start break-all text-base font-[550] tracking-[-0.01em] text-ink underline-offset-4 hover:underline"
        >
          {email}
        </a>
        <CopyEmailButton email={email} />
      </div>
    </div>
  );
}
