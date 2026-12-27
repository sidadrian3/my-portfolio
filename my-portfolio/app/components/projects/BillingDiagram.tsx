import { FiArrowDown, FiArrowRight } from "react-icons/fi";

const DAYS = 30;
const PITCH = 10;
const RADIUS = 3.6;
const WATER_DAY = 20;
const UNITS = [
  { name: "unit 1", rentDay: 5 },
  { name: "unit 2", rentDay: 12 },
  { name: "unit 3", rentDay: 27 },
  { name: "unit 4", rentDay: 8 },
];

const STEPS = [
  { who: "owner", does: "enters the meter readings and the water district's bill" },
  { who: "tenant", does: "pays, then reports it" },
  { who: "staff", does: "check it and confirm" },
];

const ARROW = "size-4 flex-none text-[var(--accent-dark)]";

function dayFill(day: number, rentDay: number) {
  if (day === rentDay) return "fill-[var(--accent-dark)]";
  if (day === WATER_DAY) return "fill-diagram-water";
  return "fill-white/10";
}

function UnitMonth({ rentDay }: { rentDay: number }) {
  return (
    <svg viewBox={`0 0 ${DAYS * PITCH} ${PITCH}`} aria-hidden className="block h-auto w-full">
      {Array.from({ length: DAYS }, (_, index) => (
        <circle
          key={index}
          className={dayFill(index + 1, rentDay)}
          cx={index * PITCH + PITCH / 2}
          cy={PITCH / 2}
          r={RADIUS}
        />
      ))}
    </svg>
  );
}

// Navy in both themes, like BLOOM's screenshot. Rent uses the project card's accent.
export function BillingDiagram() {
  return (
    <figure className="bg-diagram-panel px-4 py-5 text-[13px] leading-snug text-diagram-text sm:px-6 sm:py-6">
      <figcaption className="flex flex-wrap gap-x-5 gap-y-1">
        <span className="flex items-center gap-2">
          <span aria-hidden className="size-2.5 flex-none rounded-full bg-[var(--accent-dark)]" />
          rent, on each tenant&apos;s own day
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden className="size-2.5 flex-none rounded-full bg-diagram-water" />
          water, for every unit at once
        </span>
      </figcaption>

      <div aria-hidden className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-0.5 text-[12px]">
        {UNITS.map(({ name, rentDay }) => (
          <div key={name} className="contents">
            <span className="whitespace-nowrap">{name}</span>
            <UnitMonth rentDay={rentDay} />
          </div>
        ))}
        <span className="col-start-2 mt-1 flex justify-between">
          <span>day 1</span>
          <span>an example month</span>
          <span>day {DAYS}</span>
        </span>
      </div>

      <ol className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-4">
        {STEPS.map(({ who, does }, index) => (
          <li key={who} className="flex items-start gap-2 sm:flex-1 sm:gap-4">
            {index > 0 && (
              <>
                <FiArrowDown aria-hidden className={`${ARROW} mt-px sm:hidden`} />
                <FiArrowRight aria-hidden className={`${ARROW} mt-px hidden sm:block`} />
              </>
            )}
            <p className={index === 0 ? "pl-6 sm:pl-0" : ""}>
              <span className="font-semibold text-white">{who}</span> {does}
            </p>
          </li>
        ))}
      </ol>
    </figure>
  );
}
