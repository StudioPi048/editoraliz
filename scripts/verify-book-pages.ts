import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { preview } from "vite";
import { JSDOM } from "jsdom";
import { bookIdentities } from "../src/data/book-identities";
import { editorial } from "../src/data/editorial";
import { publicBookUrl } from "../src/lib/book-sharing";

// Exact bytes/digests supplied in the attachment; no base64 is retained.
const images: Record<string, { bytes: number; sha256: string }> = {
  "vladimir-tabua-esmeralda": {
    "bytes": 100875,
    "sha256": "54d4f7b09d90097dfbee44640e0bf8fdd48ed6ce0a8bf3e3bde36aff541f6830"
  },
  "irma-clecy": {
    "bytes": 119255,
    "sha256": "31182dbb68f23c92da84058ae1458eafe10448fe31212f793ce50a0e975451eb"
  },
  "codigo-sagrado-dentes": {
    "bytes": 73509,
    "sha256": "06bb461b344df619b169e53aad46d1f5068cbcd6e5dfda464e2a93cc9bdb1d66"
  },
  "tecendo-vida-crianca": {
    "bytes": 55919,
    "sha256": "3296752896819adcc63da1918954b29e5d8f961027603c1ba568938e89c3d2e5"
  },
  "fe-com-le": {
    "bytes": 56072,
    "sha256": "ba64be0f50e0e906f5ff4cb7aed3cf765c98474aa47977dce0b62daa1d525ef9"
  },
  "caminho-individual": {
    "bytes": 64998,
    "sha256": "94fe54ea0f67b08c1ff9eee0aacfd68c458560b75c649353a48530c27de2a1f6"
  },
  "livro-da-vida-pb": {
    "bytes": 68919,
    "sha256": "d00702a209d52521823f2e2a2bd28d43f7d3f700aab9d51b868bc9babc8d071e"
  },
  "livro-da-vida-colorido": {
    "bytes": 69650,
    "sha256": "77126e2ea0b375aec65b5fcda78312072dd2320e9228e49cd6909f521250d104"
  },
  "tecendo-vida-organizacoes": {
    "bytes": 43369,
    "sha256": "d5d71a19d729d30064399f7ae871ae7a0712759d31dba1781d5153a03e400ec6"
  },
  "ato-simbolico": {
    "bytes": 81681,
    "sha256": "5421abee5cab27dfa87e031dde4fbdfe688a5fa9d7b90a198bfa92435de1d808"
  },
  "sentido-gestacional": {
    "bytes": 49511,
    "sha256": "2afa5667711e34d2aeddaa16228eb5763bf85959ed4fd737d776abc893c72992"
  },
  "raizes-do-nome": {
    "bytes": 68857,
    "sha256": "134339f94b87269af4da97f919c1e61192d40990d997e9b5ab04e840cf75169c"
  },
  "alfabeto-divino": {
    "bytes": 105502,
    "sha256": "78112df9a53feea193a3b46b640f2622e1a55c90519ae41e91bdecdbac1e2f2d"
  },
  "manual-psicogenealogia": {
    "bytes": 54985,
    "sha256": "655a9a367d617a5274c3e1984a1ea5007447e5af031f15a744d865880934a9dc"
  }
};

function jpegSize(bytes: Buffer) {
  assert.equal(bytes.readUInt16BE(0), 0xffd8);
  assert.equal(bytes.readUInt16BE(bytes.length - 2), 0xffd9);
  let offset = 2;
  while (offset < bytes.length) {
    assert.equal(bytes[offset], 0xff);
    while (bytes[offset] === 0xff) offset++;
    const marker = bytes[offset++];
    const length = bytes.readUInt16BE(offset);
    if ([0xc0, 0xc1, 0xc2].includes(marker)) return [bytes.readUInt16BE(offset + 5), bytes.readUInt16BE(offset + 3)];
    assert.ok(length >= 2);
    offset += length;
  }
  throw new Error("JPEG sem dimensões");
}

assert.equal(bookIdentities.length, 14);
assert.deepEqual(Object.keys(images), bookIdentities.map(book => book.id));
assert.equal(readdirSync("dist/livros").filter(name => name.endsWith(".html")).length, 14);
assert.equal(readdirSync("dist/capas-whatsapp").length, 14);
const homeHtml = readFileSync("dist/index.html", "utf8");
const home = new JSDOM(homeHtml).window.document;
const assets = (doc: Document) => [...doc.querySelectorAll("script[src],link[rel=stylesheet]")].map(node => node.getAttribute("src") ?? node.getAttribute("href"));
assert.ok(assets(home).length >= 2);
assert.ok(assets(home).every(url => url?.startsWith("/assets/")));
const server = await preview({ configFile: false, preview: { host: "127.0.0.1", port: 4173, strictPort: true } });
try {
  const base = "http://127.0.0.1:4173";
  assert.equal(await (await fetch(base)).text(), homeHtml);
  for (const { id, title } of bookIdentities) {
    for (const path of [`/livros/${id}.html`, `/livros/${id}/index.html`]) {
      const res = await fetch(base + path);
      assert.equal(res.status, 200, path);
      assert.match(res.headers.get("content-type") ?? "", /text\/html/);
      const html = await res.text();
      assert.equal(html, readFileSync("dist" + path, "utf8"));
      // JSDOM parses the raw response without executing any JavaScript.
      const doc = new JSDOM(html).window.document;
      assert.equal(doc.title, `${title} | Editora LIZ`);
      assert.equal(doc.querySelectorAll("title").length, 1);
      const expected = {
        "og:title": title, "og:description": editorial[id].description,
        "og:url": publicBookUrl(id), "og:type": "website",
        "og:image": `https://editoraliz.lovable.app/capas-whatsapp/${id}.jpg`,
        "og:image:type": "image/jpeg", "og:image:alt": title,
        "og:image:width": "640", "og:image:height": "640",
        "twitter:card": "summary_large_image", "twitter:title": title,
        "twitter:description": editorial[id].description,
        "twitter:url": publicBookUrl(id), "twitter:image": `https://editoraliz.lovable.app/capas-whatsapp/${id}.jpg`, "twitter:image:alt": title,
      };
      for (const [key, value] of Object.entries(expected)) {
        const tags = doc.querySelectorAll(`meta[${key.startsWith("og:") ? "property" : "name"}="${key}"]`);
        assert.equal(tags.length, 1, `${path} ${key}`);
        assert.equal(tags[0].getAttribute("content"), value, `${path} ${key}`);
      }
      assert.equal(doc.querySelectorAll('meta[name="description"]').length, 1);
      assert.equal(doc.querySelector('meta[name="description"]')?.getAttribute("content"), editorial[id].description);
      assert.equal(doc.querySelectorAll('link[rel="canonical"]').length, 1);
      assert.equal(doc.querySelector('link[rel="canonical"]')?.getAttribute("href"), publicBookUrl(id));
      assert.deepEqual(assets(doc), assets(home));
      assert.equal(doc.body.innerHTML, home.body.innerHTML);
      if (id === "livro-da-vida-pb") assert.ok(html.includes("P&amp;B"));
    }
    const res = await fetch(`${base}/capas-whatsapp/${id}.jpg`);
    assert.equal(res.status, 200);
    assert.match(res.headers.get("content-type") ?? "", /image\/jpeg/);
    const bytes = Buffer.from(await res.arrayBuffer());
    assert.equal(bytes.length, images[id].bytes);
    assert.equal(createHash("sha256").update(bytes).digest("hex"), images[id].sha256);
    assert.ok(bytes.length <= 120000);
    assert.deepEqual(jpegSize(bytes), [640, 640]);
    assert.deepEqual(bytes, readFileSync(`public/capas-whatsapp/${id}.jpg`));
    console.log(`OK HTML cru (2 variantes) + JPEG exato: ${id}`);
  }
  console.log("14 fichas, 28 HTML estáticos e 14 JPEGs validados por HTTP sem JS. Home preservada.");
} finally {
  await new Promise<void>((resolve, reject) => server.httpServer.close(error => error ? reject(error) : resolve()));
}
