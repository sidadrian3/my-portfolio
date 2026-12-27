export const ASIDE_LINK = "whitespace-nowrap text-[14px] text-mute underline-offset-4 hover:text-ink hover:underline";
// Pads the tap area to 44px without moving anything
export const SECTION_LINK = `${ASIDE_LINK} -my-3 py-3`;

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function Section({
  label,
  id,
  children,
  className = "",
  aside,
  note,
}: {
  label: string;
  id?: string;
  children: React.ReactNode;
  className?: string;
  aside?: React.ReactNode;
  note?: React.ReactNode;
}) {
  const headingId = `${slugify(label)}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`mt-9 scroll-mt-20 sm:mt-10 ${className}`}
    >
      <div className="mb-4 flex items-baseline justify-between gap-4 max-[343px]:gap-2">
        <div className="flex items-baseline gap-3 max-[343px]:gap-2">
          <h2
            id={headingId}
            className="text-[22px] font-[650] leading-tight tracking-[-0.02em] text-ink"
          >
            {label}
          </h2>
          {note}
        </div>
        {aside}
      </div>
      <div>{children}</div>
    </section>
  );
}
