"use client";

import { useState } from "react";
import clsx from "clsx";
import { Bike, Store } from "lucide-react";
import { useStore } from "@/components/store/StoreProvider";
import { site } from "@/config/site";

export function DeliveryForm({ onDone }: { onDone: () => void }) {
  const { fulfillment, saveFulfillment } = useStore();
  const [draft, setDraft] = useState(fulfillment);
  const field = "mt-2 min-h-12 w-full rounded-xl border border-line bg-white px-3 font-normal focus-visible:outline-brand";

  return (
    <form
      className="overflow-y-auto px-5 pt-6 pb-5 sm:px-7"
      onSubmit={(event) => {
        event.preventDefault();
        saveFulfillment(draft);
        onDone();
      }}
    >
      <h2 className="pr-10 text-3xl font-extrabold">¿Dónde quieres tu pedido?</h2>
      <fieldset className="mt-5 grid grid-cols-2 gap-2">
        <legend className="sr-only">Forma de entrega</legend>
        {([
          { value: "delivery", label: "Despacho", Icon: Bike },
          { value: "retiro", label: "Retiro en local", Icon: Store },
        ] as const).map(({ value, label, Icon }) => (
          <label key={value} className={clsx("flex min-h-12 items-center justify-center gap-2 rounded-xl border px-2 text-sm font-extrabold focus-within:outline-2 focus-within:outline-brand", draft.tipo === value ? "border-brand bg-brand-soft text-brand-dark" : "border-line")}>
            <input type="radio" name="forma-entrega" className="sr-only" checked={draft.tipo === value} onChange={() => setDraft({ ...draft, tipo: value })} />
            <Icon className="size-4 shrink-0" /> {label}
          </label>
        ))}
      </fieldset>
      {draft.tipo === "delivery" ? (
        <div className="mt-5 grid gap-3">
          <label className="text-sm font-extrabold">
            Dirección
            <input
              required
              data-autofocus
              pattern={String.raw`.*\S.*`}
              autoComplete="street-address"
              className={field}
              placeholder="Calle, número y depto."
              value={draft.direccion}
              maxLength={180}
              onChange={(event) => setDraft({ ...draft, direccion: event.target.value })}
            />
          </label>
          <label className="text-sm font-extrabold">
            Comuna
            <select className={`${field} select-chevron`} value={draft.comuna} onChange={(event) => setDraft({ ...draft, comuna: event.target.value })}>
              {site.comunasDespacho.map((comuna) => <option key={comuna}>{comuna}</option>)}
            </select>
          </label>
          <p className="text-sm text-muted">Confirmamos cobertura y costo por WhatsApp.</p>
        </div>
      ) : (
        <p className="mt-5 rounded-xl bg-cream p-3 text-sm">
          Retira tu pedido en <b>{site.direccion.calle}, {site.direccion.comuna}</b>.
        </p>
      )}
      <button type="submit" className="mt-5 min-h-12 w-full rounded-xl bg-brand px-4 font-extrabold text-white hover:bg-brand-dark">
        {draft.tipo === "delivery" ? "Guardar dirección" : "Confirmar retiro"}
      </button>
    </form>
  );
}
