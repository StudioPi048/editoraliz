import { useRef, useState } from "react";
import { BookOpen, ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { editorial } from "@/data/editorial";
import familyImage from "@/assets/guia-historia-familiar.webp.asset.json";
import lifeImage from "@/assets/guia-historias-de-vida.webp.asset.json";
import depthImage from "@/assets/guia-aprofundamento.webp.asset.json";
const guideImages = [familyImage.url, lifeImage.url, depthImage.url];
import { guideInterests, guidePreferences, guideSuggestions } from "@/lib/catalog-search";

export default function GuideSection() {
  const [step, setStep] = useState(0), [interest, setInterest] = useState(0), [preference, setPreference] = useState("memorias");
  const title = useRef<HTMLHeadingElement>(null);
  const move = (next: number) => { setStep(next); requestAnimationFrame(() => title.current?.focus()); };
  const suggestions = guideSuggestions(interest, preference);
  return <section id="guia" aria-labelledby="guia-titulo" className="scroll-anchor border-t border-rule bg-warm-white"><div className="editorial-container py-8 sm:py-14 md:py-20">
    <p className="font-ui text-xs font-semibold uppercase tracking-[0.18em] text-slate">Guia de leitura</p>
    <h2 id="guia-titulo" ref={title} tabIndex={-1} className="mt-3 font-display text-3xl font-bold md:text-4xl">{step === 0 ? "Por onde você quer começar?" : step === 1 ? "Como prefere explorar?" : "Seu ponto de partida"}</h2>
    <p className="mt-3 max-w-2xl font-body text-sm leading-relaxed">Escolha o que gostaria de ler. Você pode pular etapas ou voltar para mudar sua escolha.</p>
    {step === 0 && <div role="group" aria-label="Interesse de leitura" className="mt-6 grid gap-3 sm:mt-8 sm:gap-4 md:grid-cols-3">{guideInterests.map((choice, i) => <button key={choice.id} aria-label={choice.label} aria-pressed={interest === i} onClick={() => { setInterest(i); setPreference(guidePreferences[i][0].id); }} className={`relative grid min-h-24 min-w-0 grid-cols-[92px_1fr] border text-left sm:block sm:min-h-0 ${interest === i ? "border-slate bg-paper" : "border-rule"}`}><img src={guideImages[i]} alt="" width={660} height={440} loading="lazy" className="absolute inset-y-0 left-0 h-full w-[92px] object-cover sm:static sm:aspect-[3/2] sm:h-auto sm:w-full" /><span className="col-start-2 block self-center p-2 sm:p-4"><span className="flex items-start gap-2 sm:block"><BookOpen size={18} aria-hidden="true" className="shrink-0 text-slate sm:mb-3" /><span className="block min-w-0 font-display text-base font-semibold leading-tight sm:text-xl">{choice.label}</span></span><span className="mt-1 block font-ui text-xs font-semibold sm:mt-3 sm:text-sm">{interest === i ? "Selecionado" : "Escolher este caminho"}</span></span></button>)}</div>}
    {step === 1 && <div role="group" aria-label="Preferência de leitura" className="mt-8 flex flex-wrap gap-3">{guidePreferences[interest].map(choice => <button key={choice.id} aria-pressed={preference === choice.id} onClick={() => setPreference(choice.id)} className="editorial-action">{choice.label}</button>)}</div>}
    {step === 2 && <ul className="mt-8 grid gap-4 md:grid-cols-2">{suggestions.map((book) => <li key={book.id} className="border-t border-rule py-5"><Link to={`/#livro-${book.id}`} className="flex items-center gap-4"><img src={book.image} alt="" loading="lazy" className="aspect-[3/4] w-20 object-contain" /><span><span className="block font-display text-xl font-semibold">{book.title}</span><span className="mt-2 block font-body text-sm">{editorial[book.id].description}</span></span><ArrowUpRight size={18} className="shrink-0" aria-hidden="true" /></Link></li>)}</ul>}
    <div className="mt-5 flex flex-wrap gap-3 sm:mt-7">{step > 0 && <button className="editorial-action" onClick={() => move(step - 1)}><ArrowLeft size={16} aria-hidden="true" />Voltar</button>}{step < 2 && <><button className="editorial-action bg-slate text-warm-white" onClick={() => move(step + 1)}>Avançar</button><button className="editorial-action" onClick={() => move(2)}>Pular</button></>}{step === 2 && <button className="editorial-action" onClick={() => { setInterest(0); setPreference("memorias"); move(0); }}>Recomeçar</button>}<Link to="/#catalogo" className="editorial-action">Ver todos os livros</Link></div>
  </div></section>;
}
