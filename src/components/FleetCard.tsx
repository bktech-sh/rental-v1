import Image from "next/image";
import type { Vehicle } from "@/data/content";
import { SeatIcon, GearIcon, FuelIcon, WhatsAppIcon } from "./icons";

const idr = (n: number) =>
  "Rp " + n.toLocaleString("id-ID");

export function FleetCard({ v, priority = false }: { v: Vehicle; priority?: boolean }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white shadow-[var(--shadow-sm)] transition-shadow duration-300 hover:shadow-[var(--shadow-lg)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-[var(--color-muted)]">
        <Image
          src={v.image}
          alt={v.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          quality={75}
          priority={priority}
          loading={priority ? undefined : "lazy"}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        {v.tag && (
          <span className="absolute left-3 top-3 rounded-full bg-[var(--color-slate)]/92 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
            {v.tag}
          </span>
        )}
        <span className="absolute right-3 top-3 rounded-full bg-white/92 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-[var(--color-accent)] backdrop-blur">
          {v.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-[var(--color-ink)]">{v.name}</h3>
        <p className="mt-1 text-sm text-[var(--color-muted-fg)]">{v.best}</p>

        <dl className="mt-4 grid grid-cols-3 gap-2 border-y border-[var(--color-border)] py-3 text-center">
          <Spec Icon={SeatIcon} label={`${v.seats} seats`} />
          <Spec Icon={GearIcon} label={v.transmission} />
          <Spec Icon={FuelIcon} label={v.fuel.split(" · ")[0]} />
        </dl>

        <div className="mt-4 flex flex-1 flex-col justify-end gap-3">
          <div className="flex flex-wrap items-end gap-x-4 gap-y-1">
            {v.pricing.map((p) => (
              <div key={p.label}>
                <span className="text-xs text-[var(--color-muted-fg)]">
                  {p.label}
                </span>
                <div className="font-[family-name:var(--font-heading)] text-xl font-bold text-[var(--color-ink)]">
                  {idr(p.idr)}
                  <span className="text-sm font-medium text-[var(--color-muted-fg)]">
                    /day
                  </span>
                </div>
              </div>
            ))}
          </div>
          <a
            href="https://wa.me/6281234567890"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--color-slate)] px-4 py-2.5 text-sm font-semibold text-[var(--color-slate)] transition-colors duration-200 hover:bg-[var(--color-slate)] hover:text-white"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Reserve {v.name.split(" ")[0]}
          </a>
        </div>
      </div>
    </article>
  );
}

function Spec({
  Icon,
  label,
}: {
  Icon: typeof SeatIcon;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1">
      <Icon className="h-5 w-5 text-[var(--color-accent)]" />
      <span className="text-[11px] font-medium leading-tight text-[var(--color-muted-fg)]">
        {label}
      </span>
    </div>
  );
}
