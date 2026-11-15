// Escanea public/img/productos y genera src/data/fotos.generated.ts
// Convención: el archivo se llama como el id del producto → "3x2-familiar.jpg", "hero.webp", etc.
// Se ejecuta solo antes de `npm run dev` y `npm run build` (ver package.json).
import { readdirSync, writeFileSync, existsSync } from "node:fs";
import { join, parse } from "node:path";

const DIR = join(process.cwd(), "public", "img", "productos");
const OUT = join(process.cwd(), "src", "data", "fotos.generated.ts");
const EXT = [".webp", ".avif", ".jpg", ".jpeg", ".png"];

const fotos = {};
if (existsSync(DIR)) {
  for (const file of readdirSync(DIR).sort()) {
    const { name, ext } = parse(file);
    if (!EXT.includes(ext.toLowerCase())) continue;
    // si hay varios formatos para el mismo id, gana el primero de EXT
    const prev = fotos[name];
    if (prev && EXT.indexOf(parse(prev).ext.toLowerCase()) <= EXT.indexOf(ext.toLowerCase())) continue;
    fotos[name] = `/img/productos/${file}`;
  }
}

const body = `// ⚠️ Archivo generado por scripts/fotos.mjs — no editar a mano.
// Fotos disponibles en public/img/productos (id del producto → ruta).
export const FOTOS: Record<string, string> = ${JSON.stringify(fotos, null, 2)};
`;
writeFileSync(OUT, body);
console.log(`fotos: ${Object.keys(fotos).length} imagen(es) en public/img/productos`);
