import * as Dialog from "@radix-ui/react-dialog";
import { Search, X } from "lucide-react";

export default function ProductImageDialog({ image, title }: { image: string; title: string }) {
  return <Dialog.Root><Dialog.Trigger className="editorial-action mt-4"><Search size={17} aria-hidden="true" />Ampliar imagem do produto</Dialog.Trigger><Dialog.Portal>
    <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/70" />
    <Dialog.Content className="fixed left-1/2 top-1/2 z-50 max-h-[92dvh] w-[calc(100%-2rem)] max-w-3xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto border border-rule bg-paper p-5 text-ink">
      <Dialog.Title className="pr-10 font-display text-2xl font-bold">Imagem do produto</Dialog.Title><Dialog.Description className="mt-2 font-ui text-sm">Imagem promocional de {title}. Não é uma prévia do conteúdo interno.</Dialog.Description>
      <img src={image} alt={`Imagem promocional de ${title}`} className="mx-auto mt-5 max-h-[65dvh] w-full object-contain" />
      <Dialog.Close className="editorial-action mt-4">Voltar à ficha</Dialog.Close><Dialog.Close aria-label="Fechar imagem" className="absolute right-3 top-3 p-3"><X size={20} /></Dialog.Close>
    </Dialog.Content>
  </Dialog.Portal></Dialog.Root>;
}
