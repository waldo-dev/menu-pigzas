"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { VIVOS } from "@/data/secuencias.generated";

interface Props {
  /** id del producto: si hay video en public/vivos/<id>.mp4 se anima. */
  id: string;
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
}

/**
 * Foto de producto que "cobra vida": encima de la imagen se reproduce en bucle un video corto
 * de Google Flow (vapor, queso burbujeando) solo mientras está en pantalla. Sin video, es la foto.
 */
export function FotoViva({ id, src, alt, sizes, className, priority }: Props) {
  const vivo = VIVOS[id];
  const video = vivo?.video;
  const ref = useRef<HTMLVideoElement>(null);
  const [listo, setListo] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (v.preload !== "auto") v.preload = "auto";
          v.play().catch(() => {});
        } else v.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [video]);

  return (
    <>
      <Image src={vivo?.portada ?? src} alt={alt} fill sizes={sizes} priority={priority} className={clsx("object-cover", className)} />
      {video && (
        <video
          ref={ref}
          src={video}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden
          onPlaying={() => setListo(true)}
          className={clsx("absolute inset-0 size-full object-cover transition-opacity duration-700", listo ? "opacity-100" : "opacity-0", className)}
        />
      )}
    </>
  );
}
