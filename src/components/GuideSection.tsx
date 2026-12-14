import { useRef, useState } from "react";
import { BookOpen, ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { allBooks } from "@/data/catalog";
import { guideInterests, guideSuggestions } from "@/lib/catalog-search";

export default function GuideSection() {
  const [step, setStep] = useState(0), [interest, setInterest] = useState(0), [preference, setPreference] = useState("explorar");
  const title = useRef<HTMLHeadingElement>(null);
  const move = (next: number) => { setStep(next); requestAnimationFrame(() => title.current?.focus()); };
  const suggestions = guideSuggestions(interest, preference);
  return <section id="guia" aria-labelledby="guia-titulo" className="scroll-anchor border-t border-rule bg-warm-white"><div className="editorial-container py-14 md:py-20">
    <p className="font-ui text-xs font-semibold uppercase tracking-[0.18em] text-slate">Guia de leitura · opcional</p>
    <h2 id="guia-titulo" ref={title} tabIndex={-1} className="mt-3 font-display text-3xl font-bold md:text-4xl">{step === 0 ? "Por onde você quer começar?" : step === 1 ? "Como prefere explorar?" : "Seu ponto de partida"}</h2>
    <p className="mt-3 max-w-2xl font-body text-sm leading-relaxed">Escolha um interesse e uma preferência. As indicações partem dos títulos do catálogo, não de uma avaliação clínica. Suas respostas não são guardadas.</p>
    {step === 0 && <div role="group" aria-label="Interesse de leitura" className="mt-8 grid gap-4 md:grid-cols-3">{guideInterests.map((choice, i) => <button key={choice.id} aria-pressed={interest === i} onClick={() => setInterest(i)} className={`flex items-center gap-4 border p-4 text-left ${interest === i ? "border-slate bg-paper" : "border-rule"}`}><img src={allBooks.find(book => book.id === choice.id)?.image} alt="" loading="lazy" className="aspect-[3/4] w-16 object-contain" /><span><BookOpen size={18} aria-hidden="true" className="mb-2 text-slate" /><span className="font-display text-xl font-semibold">{choice.label}</span></span></button>)}</div>}
    {step === 1 && <div role="group" aria-label="Preferência de leitura" className="mt-8 flex flex-wrap gap-3">{[{ id: "explorar", label: "Explorar um título" }, { id: "comparar", label: "Comparar possibilidades" }].map(choice => <button key={choice.id} aria-pressed={preference === choice.id} onClick={() => setPreference(choice.id)} className="editorial-action">{choice.label}</button>)}</div>}
    {step === 2 && <ul className="mt-8 grid gap-4 md:grid-cols-2">{suggestions.map((book, i) => <li key={book.id} className="border-t border-rule py-5"><Link to={`/#livro-${book.id}`} className="flex items-center gap-4"><img src={book.image} alt="" loading="lazy" className="aspect-[3/4] w-20 object-contain" /><span><span className="block font-display text-xl font-semibold">{book.title}</span><span className="mt-2 block font-body text-sm">{interest === 1 ? "Uma versão de O Livro da Vida para conhecer e comparar." : i === 0 ? `Ponto de partida do guia para ${guideInterests[interest].label.toLocaleLowerCase("pt-BR")}.` : "Outra possibilidade de leitura no catálogo."}</span></span><ArrowUpRight size={18} className="shrink-0" aria-hidden="true" /></Link></li>)}</ul>}
    <div className="mt-7 flex flex-wrap gap-3">{step > 0 && <button className="editorial-action" onClick={() => move(step - 1)}><ArrowLeft size={16} aria-hidden="true" />Voltar</button>}{step < 2 && <><button className="editorial-action bg-slate text-warm-white" onClick={() => move(step + 1)}>Avançar</button><button className="editorial-action" onClick={() => move(2)}>Pular</button></>}{step === 2 && <button className="editorial-action" onClick={() => { setInterest(0); setPreference("explorar"); move(0); }}>Recomeçar</button>}<a href="#catalogo" className="editorial-action">Explorar catálogo</a></div>
  </div></section>;
}
