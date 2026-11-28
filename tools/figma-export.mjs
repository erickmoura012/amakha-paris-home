// Ferramenta de apoio (não faz parte da página publicada).
// Baixa o JSON do arquivo Figma, todas as imagens usadas como preenchimento
// e exporta ícones/logos vetoriais em SVG. Tudo vai para a pasta .figma/ (ignorada pelo git).
//
// Uso (PowerShell):   $env:FIGMA_TOKEN="seu_token"; node tools/figma-export.mjs
// Uso (bash):         FIGMA_TOKEN=seu_token node tools/figma-export.mjs

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FILE_KEY = "b2TxEm7rvvj0ocG48zB4eP";
const OUT_DIR = new URL("../.figma/", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const token = process.env.FIGMA_TOKEN;

if (!token) {
  console.error("Defina a variável de ambiente FIGMA_TOKEN antes de rodar.");
  process.exit(1);
}

const headers = { "X-Figma-Token": token };

async function getJson(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`${res.status} em ${url}: ${await res.text()}`);
  return res.json();
}

async function download(url, filePath) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ao baixar ${url}`);
  const buffer = Buffer.from(await res.arrayBuffer());
  writeFileSync(filePath, buffer);
  return res.headers.get("content-type") ?? "";
}

function sanitize(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
}

// Percorre a árvore e coleta: nós com imagem de preenchimento e nós "vetoriais puros" (ícones/logos)
function collect(node, found = { images: [], vectors: [] }, depth = 0) {
  const fills = node.fills ?? [];
  const imageFill = fills.find((f) => f.type === "IMAGE" && f.visible !== false);
  if (imageFill) {
    found.images.push({ id: node.id, name: node.name, ref: imageFill.imageRef, box: node.absoluteBoundingBox });
  }

  const children = node.children ?? [];
  const isVectorOnly = (n) =>
    ["VECTOR", "BOOLEAN_OPERATION", "ELLIPSE", "RECTANGLE", "LINE", "STAR", "REGULAR_POLYGON"].includes(n.type)
      ? !(n.fills ?? []).some((f) => f.type === "IMAGE")
      : (n.children ?? []).length > 0 && (n.children ?? []).every(isVectorOnly);

  const box = node.absoluteBoundingBox;
  const small = box && box.width <= 260 && box.height <= 260;
  if (depth > 0 && small && children.length > 0 && isVectorOnly(node)) {
    found.vectors.push({ id: node.id, name: node.name, box });
    return found; // não desce: já exportamos o grupo inteiro
  }

  for (const child of children) collect(child, found, depth + 1);
  return found;
}

mkdirSync(join(OUT_DIR, "images"), { recursive: true });
mkdirSync(join(OUT_DIR, "svg"), { recursive: true });

console.log("1/3 Baixando JSON do arquivo...");
const file = await getJson(`https://api.figma.com/v1/files/${FILE_KEY}?geometry=paths`);
writeFileSync(join(OUT_DIR, "figma-file.json"), JSON.stringify(file));
console.log(`    OK: ${file.name} (modificado em ${file.lastModified})`);

const { images, vectors } = collect(file.document);

console.log(`2/3 Baixando ${images.length} imagens de preenchimento...`);
const { meta } = await getJson(`https://api.figma.com/v1/files/${FILE_KEY}/images`);
const manifest = [];
const seen = new Set();
for (const img of images) {
  const url = meta.images[img.ref];
  if (!url || seen.has(img.ref)) continue;
  seen.add(img.ref);
  const base = `${sanitize(img.name)}__${img.ref.slice(0, 8)}`;
  const tmpPath = join(OUT_DIR, "images", base);
  const type = await download(url, tmpPath);
  const ext = type.includes("png") ? "png" : type.includes("jpeg") ? "jpg" : type.includes("gif") ? "gif" : type.includes("webp") ? "webp" : "bin";
  const finalPath = `${tmpPath}.${ext}`;
  const { renameSync } = await import("node:fs");
  renameSync(tmpPath, finalPath);
  manifest.push({ ...img, file: `images/${base}.${ext}` });
}

console.log(`3/3 Exportando ${vectors.length} grupos vetoriais em SVG...`);
const svgManifest = [];
for (let i = 0; i < vectors.length; i += 40) {
  const chunk = vectors.slice(i, i + 40);
  const ids = chunk.map((v) => v.id).join(",");
  const { images: urls } = await getJson(`https://api.figma.com/v1/images/${FILE_KEY}?ids=${encodeURIComponent(ids)}&format=svg`);
  for (const v of chunk) {
    const url = urls[v.id];
    if (!url) continue;
    const fileName = `${sanitize(v.name)}__${v.id.replace(/[:;]/g, "-")}.svg`;
    await download(url, join(OUT_DIR, "svg", fileName));
    svgManifest.push({ ...v, file: `svg/${fileName}` });
  }
  console.log(`    ${Math.min(i + 40, vectors.length)}/${vectors.length}`);
}

writeFileSync(join(OUT_DIR, "manifest.json"), JSON.stringify({ images: manifest, vectors: svgManifest }, null, 2));
console.log("Pronto. Veja a pasta .figma/");
