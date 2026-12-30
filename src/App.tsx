/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import { 
  Check, 
  Sparkles, 
  Music, 
  FileText, 
  Zap, 
  Layers, 
  Clock, 
  ShieldCheck, 
  CreditCard, 
  Lock, 
  ThumbsUp,
  Hash,
  ArrowRight,
  Flame,
  Sliders,
  Target
} from "lucide-react";

// @ts-ignore
import packCover from "./assets/images/cover.webp";
// @ts-ignore
import demoCover from "./assets/images/demo.webp";
import VideoPlayerMock from "./components/VideoPlayerMock";
import FaqSection from "./components/FaqSection";
import SocialProofToast from "./components/SocialProofToast";
import CheckoutModal from "./components/CheckoutModal";
import SocialProofSection from "./components/SocialProofSection";
import { BenefitCard } from "./types";

const benefitsData: BenefitCard[] = [
  {
    id: "frases",
    title: "FRASES MUSICAIS",
    description: "Frases musicais cuidadosamente selecionadas para enriquecer suas linhas com mais musicalidade, criatividade e bom gosto.",
    label: "Direto ao Ponto",
    iconName: "music"
  },
  {
    id: "impacto",
    title: "FRASES DE IMPACTO",
    description: "Frases mais elaboradas e marcantes para criar momentos de destaque, surpreender e elevar o nível das suas linhas.",
    label: "Destaque e Técnica",
    iconName: "flame"
  },
  {
    id: "ritmicas",
    title: "🥁 FRASES RÍTMICAS",
    description: "Frases focadas em groove e acentuação rítmica para deixar suas linhas muito mais firmes e impactantes.",
    label: "Groove e Precisão",
    iconName: "target"
  },
  {
    id: "tablaturas",
    title: "TABLATURAS COMPLETAS",
    description: "Todas as frases contam com tablatura detalhada para você visualizar exatamente cada casa, nota e digitação no contrabaixo.",
    label: "Material em PDF",
    iconName: "fileText"
  },
  {
    id: "versoes",
    title: "TRÊS VERSÕES DE ESTUDO",
    description: "Cada frase acompanha:\n\n• Playback para ouvir a aplicação musical.\n• Metrônomo para entender o tempo exato da entrada.\n• Versão lenta para facilitar o aprendizado.",
    label: "Acelerador de Resultados",
    iconName: "sliders"
  },
  {
    id: "membros",
    title: "ÁREA DE MEMBROS EXCLUSIVA",
    description: "Assista às aulas das frases e acesse todos os materiais organizados em um portal moderno com liberação imediata no seu e-mail.",
    label: "Acesso Imediato",
    iconName: "lock"
  }
];

function YearEndMarquee({ className = "" }: { className?: string }) {
  return (
    <div
      className={`w-full bg-gradient-to-r from-[#09090b] via-[#1a070a] to-[#09090b] border-y border-yellow-400/45 py-2.5 overflow-hidden select-none shadow-lg shadow-black/50 ${className}`}
    >
      <div className="animate-yearend-marquee">
        {[0, 1].map((setIdx) => (
          <div key={setIdx} className="flex items-center shrink-0">
            {Array.from({ length: 8 }).map((_, itemIdx) => (
              <span
                key={`${setIdx}-${itemIdx}`}
                className="inline-flex items-center gap-3 px-4 font-display font-black text-xs sm:text-sm uppercase tracking-[0.2em]"
              >
                <span className="text-yellow-400">ÚLTIMO DIA</span>
                <span className="w-1.5 h-1.5 rounded-full bg-red-600 inline-block" />
                <span className="text-white">40% DE DESCONTO</span>
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 inline-block" />
                <span className="text-yellow-400">ESPECIAL DE FIM DE ANO</span>
                <span className="w-1.5 h-1.5 rounded-full bg-red-600 inline-block" />
                <span className="text-amber-100">COMECE 2027 TOCANDO EM OUTRO NÍVEL</span>
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 inline-block" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Helper to render lucide icons dynamically
  const renderIcon = (name: string) => {
    const props = { className: "w-6 h-6 text-brand-orange" };
    switch (name) {
      case "music": return <Music {...props} />;
      case "flame": return <Flame {...props} />;
      case "sliders": return <Sliders {...props} />;
      case "hash": return <Hash {...props} />;
      case "fileText": return <FileText {...props} />;
      case "zap": return <Zap {...props} />;
      case "layers": return <Layers {...props} />;
      case "clock": return <Clock {...props} />;
      case "target": return <Target {...props} />;
      case "lock": return <Lock {...props} />;
      default: return <Music {...props} />;
    }
  };

  const handleOpenCheckout = () => {
    setIsCheckoutOpen(true);
  };

  const handleScrollToOffer = () => {
    const ctaSection = document.getElementById("cta-section");
    if (ctaSection) {
      ctaSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark text-slate-100 font-sans selection:bg-brand-orange selection:text-white relative overflow-hidden">
      
      {/* Decorative ambient background glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] ambient-glow-orange pointer-events-none opacity-40" />
      <div className="absolute top-[30%] right-[-10%] w-[500px] h-[500px] ambient-glow-amber pointer-events-none opacity-30" />
      <div className="absolute bottom-[20%] left-[-15%] w-[600px] h-[600px] ambient-glow-orange pointer-events-none opacity-30" />

      {/* Header Announcement Badge */}
      <div className="w-full bg-gradient-to-r from-[#2e090d] via-[#6b121b] to-[#2e090d] border-b border-yellow-400/45 py-2.5 px-3 sm:px-4 text-center relative z-50 shadow-md shadow-black/40">
        <p className="text-[10px] sm:text-xs md:text-sm font-display font-extrabold tracking-[0.04em] sm:tracking-[0.12em] uppercase text-white flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap sm:flex-nowrap">
          <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.9)] animate-twinkle-soft hidden sm:inline-block" aria-hidden="true" />
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden="true">⏳</span>
            <span>
              <span className="text-yellow-300 drop-shadow-[0_0_10px_rgba(253,224,71,0.45)]">
                ÚLTIMO DIA
              </span>{" "}
              DA CONDIÇÃO ESPECIAL DE FIM DE ANO!
            </span>
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.9)] animate-twinkle-soft hidden sm:inline-block" style={{ animationDelay: "1.4s" }} aria-hidden="true" />
        </p>
      </div>
      <YearEndMarquee className="relative z-40 border-t-0" />

      <main className="w-full space-y-24 py-12 md:py-20">
        
        {/* ================= HERO SECTION ================= */}
        <section id="hero-section" className="text-center space-y-12 max-w-6xl mx-auto px-6">
          {/* Main Headings */}
          <div className="space-y-4 max-w-4xl mx-auto">
            <h2 className="text-lg md:text-xl font-mono uppercase tracking-[0.25em] text-slate-400 font-medium">
              Todo grande baixista tem um segredo:
            </h2>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-extrabold italic tracking-tight text-white uppercase leading-none">
              um repertório enorme de <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-brand-amber drop-shadow-[0_2px_15px_rgba(249,115,22,0.3)] px-2">FRASES</span> na cabeça.
            </h1>
          </div>

          {/* Cover Artwork directly below headline with discreet golden year-end celebration light accents */}
          <div className="w-full max-w-sm md:max-w-md mx-auto aspect-square relative group">
            {/* Discreet golden twinkling points outside the cover frame */}
            <span className="pointer-events-none absolute -top-3 -left-3 w-2 h-2 rounded-full bg-yellow-300 shadow-[0_0_12px_rgba(253,224,71,0.95)] animate-twinkle-soft z-20" aria-hidden="true" />
            <span className="pointer-events-none absolute top-1/4 -right-4 w-1.5 h-1.5 rounded-full bg-amber-200 shadow-[0_0_10px_rgba(253,230,138,0.9)] animate-twinkle-soft z-20" style={{ animationDelay: "1.1s" }} aria-hidden="true" />
            <span className="pointer-events-none absolute -top-4 right-10 w-1.5 h-1.5 rounded-full bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.9)] animate-twinkle-soft z-20" style={{ animationDelay: "2s" }} aria-hidden="true" />
            <span className="pointer-events-none absolute bottom-1/3 -left-4 w-1.5 h-1.5 rounded-full bg-yellow-300 shadow-[0_0_10px_rgba(253,224,71,0.85)] animate-twinkle-soft z-20" style={{ animationDelay: "0.7s" }} aria-hidden="true" />
            <span className="pointer-events-none absolute -bottom-3 -right-3 w-2 h-2 rounded-full bg-yellow-300 shadow-[0_0_12px_rgba(253,224,71,0.95)] animate-twinkle-soft z-20" style={{ animationDelay: "1.7s" }} aria-hidden="true" />
            <span className="pointer-events-none absolute -bottom-3 left-12 w-1 h-1 rounded-full bg-amber-200 shadow-[0_0_8px_rgba(253,230,138,0.9)] animate-twinkle-soft z-20" style={{ animationDelay: "2.5s" }} aria-hidden="true" />
            <Sparkles className="pointer-events-none absolute -top-5 right-2 w-4 h-4 text-yellow-300/80 animate-twinkle-soft z-20" style={{ animationDelay: "0.5s" }} aria-hidden="true" />
            <Sparkles className="pointer-events-none absolute -bottom-5 left-2 w-3.5 h-3.5 text-yellow-300/75 animate-twinkle-soft z-20" style={{ animationDelay: "1.8s" }} aria-hidden="true" />

            {/* Subtle warm golden & deep crimson ambient glow behind frame */}
            <div className="absolute -inset-2 bg-gradient-to-tr from-[#6b121b]/35 via-brand-amber/20 to-yellow-400/30 rounded-3xl blur-xl opacity-55 group-hover:opacity-75 transition-opacity duration-500 pointer-events-none" />
            {/* Glowing border frame */}
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-orange to-brand-amber rounded-2xl blur opacity-35 group-hover:opacity-60 transition-opacity duration-300" />
            <div className="absolute inset-0 bg-gradient-to-tr from-yellow-400/45 via-[#6b121b]/30 to-brand-amber/45 rounded-2xl p-[1px]">
              <div className="h-full w-full bg-brand-dark rounded-2xl overflow-hidden relative">
                <img
                  src={packCover || "/images/cover.webp"}
                  alt="Biblioteca de Frases Cover Art"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (target.src !== window.location.origin + "/images/cover.webp") {
                      target.src = "/images/cover.webp";
                    }
                  }}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Headline description paragraph, now below the image */}
          <div className="space-y-6">
            <p className="text-base md:text-lg text-slate-300 max-w-2xl mx-auto font-sans leading-relaxed px-4">
              Uma biblioteca de frases <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-brand-amber font-extrabold">EXCLUSIVAS</span> e de alto impacto para você estudar, adaptar e desenvolver linhas de baixo que realmente chamam atenção.
            </p>
            
            <div className="flex flex-col items-center gap-2.5">
              <button 
                onClick={handleScrollToOffer}
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-brand-orange to-brand-amber font-extrabold text-white text-sm tracking-wide uppercase hover:opacity-90 transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-brand-orange/25 group"
              >
                Garantir Minha Biblioteca
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              <p className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider text-yellow-300/95">
                ⏳ ÚLTIMO DIA PARA APROVEITAR SEUS 40% DE DESCONTO!
              </p>
            </div>
          </div>
        </section>

        {/* ================= DEMO VIDEO SECTION ================= */}
        <section id="video-section" className="text-center space-y-10 py-10 max-w-6xl mx-auto px-6">
          <div className="space-y-3">
            <h2 className="text-3xl md:text-5xl font-display font-extrabold italic tracking-tight text-white uppercase">
              Frases prontas para <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-brand-amber px-2">estudar e aplicar</span>
            </h2>
          </div>

          {/* Styled Demo Image */}
          <div className="relative w-full max-w-4xl mx-auto rounded-2xl overflow-hidden border border-white/[0.08] bg-brand-card shadow-2xl shadow-brand-orange/5 group">
            {/* Glowing border effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-orange to-brand-amber rounded-2xl blur opacity-10 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none" />
            <img
              src={demoCover || "/images/demo.webp"}
              alt="Frases de Exemplo"
              loading="lazy"
              decoding="async"
              onError={(e) => {
                const target = e.currentTarget;
                if (target.src !== window.location.origin + "/images/demo.webp") {
                  target.src = "/images/demo.webp";
                }
              }}
              className="w-full h-auto object-cover rounded-2xl relative z-10 transition-transform duration-500 hover:scale-[1.01]"
            />
          </div>
        </section>

        {/* ================= GRID / BENEFITS SECTION ================= */}
        <section className="space-y-14 py-10 relative max-w-6xl mx-auto px-6">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] ambient-glow-orange pointer-events-none opacity-20" />
          
          <div className="text-center space-y-2">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-brand-orange">
              Vídeos + Tablaturas + Suporte WhatsApp
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-extrabold italic tracking-tight text-white uppercase">
              O que você <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-brand-amber px-2">recebe</span>
            </h2>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
            {benefitsData.map((item) => (
              <div
                key={item.id}
                className="group relative p-6 md:p-8 rounded-2xl bg-brand-card/40 border border-white/[0.05] hover:border-brand-orange/30 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between gap-6 hover:shadow-xl hover:shadow-brand-orange/5"
              >
                {/* Accent line */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-brand-orange/0 via-brand-orange/30 to-brand-orange/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="space-y-4">
                  {/* Icon Container */}
                  <div className="w-12 h-12 rounded-xl bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center shadow-inner">
                    {renderIcon(item.iconName)}
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-lg font-bold text-white uppercase font-display tracking-tight group-hover:text-brand-orange transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-sm text-slate-400 leading-relaxed whitespace-pre-line">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Badge Bottom label */}
                <div className="pt-2 border-t border-white/[0.04] flex items-center justify-between">
                  <span className="text-xs font-mono text-brand-amber font-semibold tracking-wide uppercase flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5 text-brand-orange" />
                    {item.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= SOCIAL PROOF SECTION (PRINTS REAIS) ================= */}
        <div className="!mt-8 md:!mt-12">
          <SocialProofSection />
        </div>

        {/* ================= WHY STUDY PHRASES SECTION ================= */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="!mt-4 md:!mt-6 py-10 md:py-16 relative z-10 border-t border-b border-white/[0.04] overflow-hidden w-full bg-gradient-to-b from-brand-dark via-brand-orange/[0.04] to-brand-dark"
        >
          {/* Subtle background ambient glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] ambient-glow-orange pointer-events-none opacity-10 blur-3xl" />
          
          <div className="max-w-3xl mx-auto px-6 space-y-8 relative z-10">
            <div className="space-y-4">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-brand-orange flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-ping" />
                POR QUE ESTUDAR FRASES?
              </span>
              
              <h3 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold text-white uppercase italic tracking-tight leading-none">
                O ATALHO PARA UMA <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-brand-amber drop-shadow-[0_2px_10px_rgba(249,115,22,0.2)] px-2">EXECUÇÃO PROFISSIONAL</span>
              </h3>

              <div className="space-y-4 text-slate-300 text-sm md:text-base leading-relaxed pt-2">
                <p>
                  Grandes baixistas não criam todas as ideias do zero.
                </p>
                <p>
                  Eles desenvolvem seu repertório estudando frases, adaptando ideias e incorporando novos recursos ao próprio jeito de tocar.
                </p>
                <p>
                  Quanto maior o repertório de frases, mais natural se torna criar linhas interessantes, improvisar com segurança e tocar com mais criatividade.
                </p>
                <p className="text-white font-semibold border-l-2 border-brand-orange pl-3 py-0.5">
                  A Biblioteca de Frases foi criada exatamente para acelerar esse processo, reunindo ideias práticas que você poderá estudar, adaptar e aplicar no seu próprio estilo.
                </p>
              </div>
            </div>

            {/* Três pequenos benefícios com ícones */}
            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] hover:border-brand-orange/15 transition-all duration-300">
                <div className="w-10 h-10 rounded-lg bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center shrink-0 shadow-inner">
                  <Music className="w-5 h-5 text-brand-orange" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm md:text-base uppercase font-display tracking-wide">
                    Amplie seu repertório musical
                  </h4>
                  <p className="text-xs md:text-sm text-slate-400 mt-0.5">
                    Descubra caminhos melódicos e rítmicos que transformam grooves simples em linhas profissionais.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] hover:border-brand-orange/15 transition-all duration-300">
                <div className="w-10 h-10 rounded-lg bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center shrink-0 shadow-inner">
                  <Zap className="w-5 h-5 text-brand-orange" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm md:text-base uppercase font-display tracking-wide">
                    Tenha novas ideias para criar linhas de baixo
                  </h4>
                  <p className="text-xs md:text-sm text-slate-400 mt-0.5">
                    Nunca mais fique sem ideias ou travado na hora de criar ou improvisar uma condução.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] hover:border-brand-orange/15 transition-all duration-300">
                <div className="w-10 h-10 rounded-lg bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center shrink-0 shadow-inner">
                  <Target className="w-5 h-5 text-brand-orange" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm md:text-base uppercase font-display tracking-wide">
                    Estude frases prontas e adapte ao seu estilo
                  </h4>
                  <p className="text-xs md:text-sm text-slate-400 mt-0.5">
                    Absorva a linguagem musical de forma prática e aplique no seu som imediatamente.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* ================= CTA BUY SECTION ================= */}
        <section id="cta-section" className="py-12 relative z-10 w-full">
          <YearEndMarquee className="py-3 mb-10" />

          <div className="max-w-xl mx-auto px-6 text-center relative">
            <div className="absolute inset-0 bg-gradient-to-r from-[#6b121b]/40 via-brand-amber/20 to-[#6b121b]/40 rounded-3xl blur-2xl opacity-30 -z-10" />

            {/* Golden & Year-End Accent Border styling */}
            <div className="relative rounded-2xl p-7 sm:p-8 md:p-12 bg-gradient-to-b from-[#161224]/95 to-brand-card/95 border border-yellow-400/35 shadow-[0_20px_60px_rgba(0,0,0,0.55),0_0_35px_rgba(107,18,27,0.25)] space-y-8">
              {/* Subtle golden celebration corner sparkles */}
              <span className="pointer-events-none absolute top-4 left-4 w-1.5 h-1.5 rounded-full bg-yellow-300 shadow-[0_0_8px_rgba(253,224,71,0.9)] animate-twinkle-soft" aria-hidden="true" />
              <span className="pointer-events-none absolute top-4 right-4 w-1.5 h-1.5 rounded-full bg-yellow-300 shadow-[0_0_8px_rgba(253,224,71,0.9)] animate-twinkle-soft" style={{ animationDelay: "1.5s" }} aria-hidden="true" />
              <span className="pointer-events-none absolute bottom-4 left-4 w-1 h-1 rounded-full bg-amber-200/80 shadow-[0_0_6px_rgba(253,230,138,0.8)] animate-twinkle-soft" style={{ animationDelay: "2.1s" }} aria-hidden="true" />
              <span className="pointer-events-none absolute bottom-4 right-4 w-1 h-1 rounded-full bg-amber-200/80 shadow-[0_0_6px_rgba(253,230,138,0.8)] animate-twinkle-soft" style={{ animationDelay: "0.8s" }} aria-hidden="true" />

              <div className="flex flex-wrap items-center justify-center gap-2">
                <span className="px-4 py-1.5 rounded-full bg-gradient-to-r from-[#4a0e14] via-[#6b121b] to-[#4a0e14] border border-yellow-400/45 text-white font-mono text-xs font-bold uppercase tracking-wider shadow-md shadow-black/40">
                  ⏳ ESPECIAL DE FIM DE ANO
                </span>
              </div>

              <div className="space-y-3">
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-md mx-auto">
                  Comece 2027 com um arsenal de novas frases na manga, mais criatividade e muito mais liberdade para enriquecer suas linhas de baixo.
                </p>
                <p className="text-xs sm:text-sm font-display font-extrabold uppercase tracking-[0.14em] text-yellow-300 drop-shadow-[0_2px_10px_rgba(234,179,8,0.28)] pt-1">
                  ÚLTIMO DIA DA CONDIÇÃO ESPECIAL!
                </p>
                <div className="pt-1 flex justify-center">
                  <span className="px-4 py-1.5 rounded-full bg-gradient-to-r from-[#4a0e14] via-[#6b121b] to-[#4a0e14] border border-yellow-400/45 text-yellow-300 font-mono text-xs sm:text-sm font-extrabold uppercase tracking-wider shadow-[0_0_16px_rgba(234,179,8,0.18)]">
                    40% DE DESCONTO
                  </span>
                </div>

                <div className="pt-2 space-y-1">
                  <p className="text-slate-400 text-sm font-medium flex flex-wrap items-center justify-center gap-2">
                    <span>Preço Normal</span>
                    <span className="line-through text-red-400 font-bold text-base">R$ 97,90</span>
                    <span>— Agora por:</span>
                  </p>
                  <div className="flex items-baseline justify-center gap-1.5 pt-1">
                    <span className="text-3xl md:text-4xl font-extrabold text-brand-orange">R$</span>
                    <span className="text-6xl sm:text-7xl md:text-8xl font-black font-display text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-100 to-slate-400 leading-none drop-shadow-md">
                      57,90
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-slate-200 pt-1">
                    Parcele no Pix ou no cartão
                  </p>
                  <p className="text-2xs font-mono text-brand-amber uppercase tracking-widest pt-1">
                    * Acesso vitalício. Sem mensalidades.
                  </p>
                </div>

              <div className="pt-6 pb-4 border-t border-white/[0.05] text-left max-w-xs md:max-w-sm mx-auto space-y-2.5">
                {[
                  "Biblioteca de Frases para Contrabaixo",
                  "Tablaturas completas de todas as frases",
                  "Acesso à Área de Membros",
                  "Frases Musicais",
                  "Frases de Impacto",
                  "Frases Rítmicas",
                  "Playback de todas as frases",
                  "Versão com metrônomo",
                  "Versão lenta",
                  "Acesso imediato",
                  "Suporte via WhatsApp"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-slate-300 text-sm">
                    <span className="text-brand-orange font-bold text-base select-none leading-none shrink-0">✔</span>
                    <span className="font-medium text-slate-200 leading-tight">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Big Action Button */}
            <div className="space-y-4">
              <motion.a
                href="https://pay.cakto.com.br/73jcq4o_973479"
                target="_blank"
                rel="noopener noreferrer"
                animate={{
                  scale: [1, 1.03, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-full py-5 rounded-2xl bg-gradient-to-r from-brand-orange to-brand-amber font-extrabold text-white text-base tracking-wider uppercase hover:opacity-95 transition-all cursor-pointer shadow-xl shadow-brand-orange/25 flex justify-center items-center gap-2 group relative overflow-hidden"
              >
                {/* Simple shine effect */}
                <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:animate-shine" />
                
                QUERO GARANTIR MEU ACESSO AGORA
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1 shrink-0" />
              </motion.a>

              <p className="text-xs sm:text-sm font-display font-extrabold uppercase tracking-wider text-yellow-300 drop-shadow-[0_2px_10px_rgba(234,179,8,0.28)] pt-1">
                ⏳ APROVEITE ANTES QUE A CONDIÇÃO ESPECIAL TERMINE!
              </p>

              {/* Secure checkout seals */}
              <div className="flex justify-center items-center gap-6 text-[10px] font-mono text-slate-400 pt-2 border-t border-white/[0.04]">
                <span className="flex items-center gap-1">
                  <Lock className="w-3.5 h-3.5 text-brand-orange" />
                  Compra 100% Segura
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-brand-orange" />
                  Acesso Imediato
                </span>
                <span className="flex items-center gap-1">
                  <ThumbsUp className="w-3.5 h-3.5 text-brand-orange" />
                  Garantia de Satisfação
                </span>
              </div>
            </div>
          </div>
          </div>
        </section>

        {/* ================= FAQ SECTION ================= */}
        <FaqSection />

      </main>

      {/* ================= FOOTER ================= */}
      <footer className="w-full border-t border-white/[0.05] bg-black/40 py-10 px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto space-y-1.5 text-slate-400 text-sm">
          <p className="font-bold text-white font-display tracking-wider uppercase">BÍBLIOTECA DE FRASES PARA CONTRABAIXO</p>
          <p className="text-xs text-slate-500">Todos os direitos reservados © 2026</p>
        </div>
      </footer>

      {/* ================= POPUP / PORTAL WIDGETS ================= */}
      <SocialProofToast />
      
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        price={57.9}
      />
    </div>
  );
}
