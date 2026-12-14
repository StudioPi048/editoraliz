import type { Plugin } from "vite";
import { bookIdentities } from "../src/data/book-identities";
import { renderBookHtml } from "../src/lib/book-sharing";

export function bookPagesPlugin(): Plugin {
  return {
    name: "editora-liz-static-book-pages",
    apply: "build",
    enforce: "post",
    generateBundle: {
      order: "post",
      handler(_, bundle) {
        const index = bundle["index.html"];
        if (!index || index.type !== "asset") throw new Error("index.html compilado não encontrado");
        const template = String(index.source);
        for (const { id } of bookIdentities) {
          const source = renderBookHtml(template, id);
          this.emitFile({ type: "asset", fileName: `livros/${id}.html`, source });
          this.emitFile({ type: "asset", fileName: `livros/${id}/index.html`, source });
        }
      },
    },
  };
}
