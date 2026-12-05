"use client";

import { useEffect, useState } from "react";
import { ChevronDown, Search, X } from "lucide-react";
import { CARTA } from "@/data/menu";
import { norm } from "@/lib/format";
import { useStore } from "@/components/store/StoreProvider";
import { ProductCard } from "./ProductCard";
import { BuildYourOwn } from "./BuildYourOwn";
import { ProductBuilder } from "./ProductSheet";

const VISIBLE_COMBOS = 3;
export function MenuSection() {
  const { productId, closeProduct, storefront, catalog } = useStore();
  const [query, setQuery] = useState("");
  const [showCombos, setShowCombos] = useState(false);
  const search = norm(query.trim());
  const active = productId ? catalog.get(productId) : undefined;

  useEffect(() => {
    const resetQuery = () => {
      if (CARTA.some((category) => location.hash === `#${category.anchor}`)) setQuery("");
    };
    window.addEventListener("hashchange", resetQuery);
    return () => window.removeEventListener("hashchange", resetQuery);
  }, []);

  const groups = CARTA.map((group) => {
    const products = storefront.products.filter((product) =>
      product.categoria === group.id || (group.id === "favoritas" && product.categoria === "veggie"));
    const results = search ? products.filter((product) => norm(`${product.nombre} ${product.descripcion}`).includes(search)) : products;
    return { ...group, products, results };
  });

  function closeBuilder(id: string, anchor: string) {
    closeProduct();
    const target = document.getElementById(`producto-${id}`) ?? document.getElementById(anchor);
    target?.focus();
  }

  return (
    <div id="menu" className="site-anchor store-wrap pt-4 pb-16 sm:pt-6">
      {groups.map((group, index) => {
        const isCombo = group.id === "combos";
        const custom = group.id === "arma" && group.products.length === 1 && group.products[0].armable;
        const expandedProduct = active?.armable && !custom && (active.categoria === group.id || (group.id === "favoritas" && active.categoria === "veggie")) ? active : null;
        const isEmpty = group.results.length === 0 && !expandedProduct;
        const items = isCombo && !showCombos && !search ? group.results.slice(0, VISIBLE_COMBOS) : group.results;
        return (
          <section
            key={group.id}
            id={group.anchor}
            tabIndex={-1}
            aria-labelledby={!isEmpty || index === 0 ? `titulo-${group.anchor}` : undefined}
            className={`site-anchor outline-none ${isEmpty && index !== 0 ? "" : "border-t border-line pt-5 pb-9 sm:pt-6 sm:pb-12"}`}
          >
            {(!isEmpty || index === 0) && (
              <div className="mb-4 flex flex-wrap items-end justify-between gap-3 sm:mb-5">
                <div>
                  <h2 id={`titulo-${group.anchor}`} className="text-3xl font-extrabold text-grape min-[380px]:text-4xl sm:text-[3.3rem]">{group.id === "arma" ? storefront.copy.buildTitle : group.nombre}</h2>
                  {group.id === "arma" ? <p className="mt-1 text-sm text-muted sm:text-base">{storefront.copy.buildDescription}</p> : group.descripcion && <p className="mt-1 text-sm text-muted sm:text-base">{group.descripcion}</p>}
                </div>
                {index === 0 && (
                  <label className="flex min-h-11 w-full items-center gap-2 rounded-lg border border-line bg-white px-3 focus-within:border-brand sm:w-64">
                    <Search className="size-4 shrink-0 text-grape" />
                    <input
                      type="search"
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder="Buscar en la carta"
                      aria-label="Buscar en la carta"
                      className="min-w-0 flex-1 text-sm outline-none [&::-webkit-search-cancel-button]:hidden"
                    />
                    {query && <button type="button" onClick={() => setQuery("")} aria-label="Limpiar búsqueda" className="grid size-8 place-items-center text-grape"><X className="size-4" /></button>}
                  </label>
                )}
              </div>
            )}
            {expandedProduct && (
              <div className="mb-5">
                <ProductBuilder key={expandedProduct.id} product={expandedProduct} id={`armador-${group.anchor}`} onDone={() => closeBuilder(expandedProduct.id, group.anchor)} />
              </div>
            )}
            {custom && items.length === 1 ? (
              <BuildYourOwn product={items[0]} />
            ) : items.length > 0 && (
              <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
                {items.map((product) => (
                  <ProductCard key={product.id} product={product} builderId={product.armable ? `armador-${group.anchor}` : undefined} />
                ))}
              </div>
            )}
            {isCombo && !search && group.results.length > VISIBLE_COMBOS && (
              <button
                type="button"
                aria-expanded={showCombos}
                onClick={() => setShowCombos((value) => !value)}
                className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg border border-brand/25 bg-white px-4 text-sm font-extrabold text-grape hover:border-brand hover:bg-brand-soft"
              >
                {showCombos ? "Ver menos combos" : "Ver todos los combos"}
                <ChevronDown className={`size-4 transition-transform ${showCombos ? "rotate-180" : ""}`} />
              </button>
            )}
          </section>
        );
      })}
      {groups.every((group) => group.results.length === 0) && (
        <p role="status" className="rounded-xl border border-line bg-white p-5 text-muted">No encontramos productos para “{query}”.</p>
      )}
    </div>
  );
}
