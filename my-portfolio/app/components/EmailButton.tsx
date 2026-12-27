export const PILL = "press inline-flex min-h-11 items-center rounded-full px-[18px] text-sm";

export function EmailButton({ email }: { email: string }) {
  return (
    <a href={`mailto:${email}`} className={`${PILL} bg-ink font-semibold text-bg`}>
      email me
    </a>
  );
}
