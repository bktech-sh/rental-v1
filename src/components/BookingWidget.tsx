"use client";

import { useId, useMemo, useState } from "react";
import { CarIcon, ScooterIcon, SteeringIcon, PinIcon, ArrowRightIcon } from "./icons";

type Vtype = "car" | "bike" | "driver";

const VEHICLE_OPTIONS: { value: Vtype; label: string; Icon: typeof CarIcon }[] = [
  { value: "car", label: "Self-drive car", Icon: CarIcon },
  { value: "bike", label: "Scooter / bike", Icon: ScooterIcon },
  { value: "driver", label: "With driver", Icon: SteeringIcon },
];

const LOCATIONS = [
  "Bukittinggi (city centre)",
  "Bukittinggi — my hotel",
  "Minangkabau Airport (PDG)",
  "Padang",
  "Payakumbuh",
];

/**
 * Hero booking widget. Fully keyboard-navigable:
 *  - Vehicle type is a radiogroup (arrow keys move selection, roving tabindex).
 *  - Location is a native <select>, dates native <input type=date>.
 *  - Submit is a real <button>; the "form" prevents default and shows a summary.
 */
export function BookingWidget() {
  const baseId = useId();
  const today = "2026-07-03"; // deterministic default (server date) to avoid hydration drift
  const [vtype, setVtype] = useState<Vtype>("car");
  const [location, setLocation] = useState(LOCATIONS[0]);
  const [pickup, setPickup] = useState(today);
  const [ret, setRet] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const days = useMemo(() => {
    if (!pickup || !ret) return 0;
    const d = (Date.parse(ret) - Date.parse(pickup)) / 86400000;
    return d > 0 ? Math.round(d) : 0;
  }, [pickup, ret]);

  function onKeyRadio(e: React.KeyboardEvent, idx: number) {
    const keys = ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    const dir = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1;
    const next = (idx + dir + VEHICLE_OPTIONS.length) % VEHICLE_OPTIONS.length;
    setVtype(VEHICLE_OPTIONS[next].value);
    document
      .getElementById(`${baseId}-vt-${next}`)
      ?.focus();
  }

  const selectedLabel =
    VEHICLE_OPTIONS.find((o) => o.value === vtype)?.label ?? "";

  return (
    <form
      className="rounded-2xl bg-white/95 p-4 shadow-[var(--shadow-xl)] ring-1 ring-black/5 backdrop-blur sm:p-5"
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      aria-label="Find an available vehicle"
    >
      {/* Vehicle type — radiogroup */}
      <div
        role="radiogroup"
        aria-label="Vehicle type"
        className="mb-4 grid grid-cols-3 gap-1.5 rounded-xl bg-[var(--color-muted)] p-1.5"
      >
        {VEHICLE_OPTIONS.map((opt, i) => {
          const active = vtype === opt.value;
          return (
            <button
              type="button"
              key={opt.value}
              id={`${baseId}-vt-${i}`}
              role="radio"
              aria-checked={active}
              tabIndex={active ? 0 : -1}
              onClick={() => setVtype(opt.value)}
              onKeyDown={(e) => onKeyRadio(e, i)}
              className={`flex cursor-pointer items-center justify-center gap-2 rounded-lg px-2.5 py-2.5 text-sm font-medium transition-colors duration-200 ${
                active
                  ? "bg-[var(--color-slate)] text-white shadow-sm"
                  : "text-[var(--color-muted-fg)] hover:text-[var(--color-ink)]"
              }`}
            >
              <opt.Icon
                className="h-5 w-5 shrink-0"
                style={{ color: active ? "var(--color-accent-bright)" : "currentColor" }}
              />
              <span className="hidden sm:inline">{opt.label}</span>
              <span className="sm:hidden">
                {opt.value === "car" ? "Car" : opt.value === "bike" ? "Bike" : "Driver"}
              </span>
            </button>
          );
        })}
      </div>

      {/* Fields — on mobile: location full-width, the two dates share a row,
          then search full-width, so both date pickers are visible together. */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-[1.4fr_1fr_1fr_auto] lg:items-end">
        <Field label="Pickup location" htmlFor={`${baseId}-loc`} className="col-span-2 lg:col-span-1">
          <div className="relative">
            <PinIcon className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--color-muted-fg)]" />
            <select
              id={`${baseId}-loc`}
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="h-12 w-full cursor-pointer appearance-none rounded-lg border border-[var(--color-border)] bg-white pl-10 pr-8 text-[15px] text-[var(--color-ink)] transition-colors focus:border-[var(--color-accent)]"
            >
              {LOCATIONS.map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
          </div>
        </Field>

        <Field label="Pickup date" htmlFor={`${baseId}-pick`}>
          <input
            id={`${baseId}-pick`}
            type="date"
            value={pickup}
            min={today}
            onChange={(e) => setPickup(e.target.value)}
            className="h-12 w-full cursor-pointer rounded-lg border border-[var(--color-border)] bg-white px-3 text-[15px] text-[var(--color-ink)] transition-colors focus:border-[var(--color-accent)]"
          />
        </Field>

        <Field label="Return date" htmlFor={`${baseId}-ret`}>
          <input
            id={`${baseId}-ret`}
            type="date"
            value={ret}
            min={pickup || today}
            onChange={(e) => setRet(e.target.value)}
            className="h-12 w-full cursor-pointer rounded-lg border border-[var(--color-border)] bg-white px-3 text-[15px] text-[var(--color-ink)] transition-colors focus:border-[var(--color-accent)]"
          />
        </Field>

        <button
          type="submit"
          className="group col-span-2 flex h-12 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--color-accent)] px-6 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[var(--color-accent-hover)] lg:col-span-1 lg:px-5"
        >
          Search
          <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </button>
      </div>

      {/* Live summary / result */}
      <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-[var(--color-muted-fg)]" aria-live="polite">
        {submitted ? (
          <span className="font-medium text-[var(--color-accent)]">
            Great — checking availability for a {selectedLabel.toLowerCase()} in{" "}
            {location}
            {days > 0 ? `, ${days} day${days > 1 ? "s" : ""}` : ""}. We&apos;ll
            confirm on WhatsApp within the hour.
          </span>
        ) : (
          <>
            <span>No card needed to check availability.</span>
            {days > 0 && (
              <span className="text-[var(--color-ink)]">
                · {days} day{days > 1 ? "s" : ""} selected
              </span>
            )}
          </>
        )}
      </div>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  children,
  className = "",
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label htmlFor={htmlFor} className={`block ${className}`}>
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--color-muted-fg)]">
        {label}
      </span>
      {children}
    </label>
  );
}
