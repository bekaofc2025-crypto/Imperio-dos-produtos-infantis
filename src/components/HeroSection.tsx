import { useState } from 'react';
import { ArrowDown, BookOpen } from 'lucide-react';
import { ACTIVITY_SAMPLES, BRAND_COVERS } from '../data/catalog';

interface HeroSectionProps {
  onExploreClick: () => void;
}

export function HeroSection({ onExploreClick }: HeroSectionProps) {
  const [coverFailed, setCoverFailed] = useState(false);

  const previewLeft = ACTIVITY_SAMPLES.find((s) => s.pageNumber === 55);
  const previewRight = ACTIVITY_SAMPLES.find((s) => s.pageNumber === 47);

  return (
    <section
      id="inicio"
      className="bg-paper-dots relative overflow-hidden bg-gradient-to-b from-[#E0F2FE] via-[#F0F9FF] to-[#F6FAFF] pb-14 pt-8 sm:pb-20 sm:pt-12 lg:pb-24 lg:pt-16"
    >
      {/* Subtle decorative sky/rainbow arcs — pure compositor SVG background */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-120px] h-[380px] w-[380px] opacity-25 sm:h-[520px] sm:w-[520px]"
        viewBox="0 0 400 400"
        fill="none"
      >
        <circle cx="200" cy="200" r="180" stroke="#EC4899" strokeWidth="14" />
        <circle cx="200" cy="200" r="158" stroke="#FACC15" strokeWidth="14" />
        <circle cx="200" cy="200" r="136" stroke="#22C55E" strokeWidth="14" />
        <circle cx="200" cy="200" r="114" stroke="#0EA5E9" strokeWidth="14" />
        <circle cx="200" cy="200" r="92" stroke="#9333EA" strokeWidth="14" />
      </svg>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <div className="text-center lg:col-span-6 lg:text-left">
            <p className="font-display mb-4 inline-block rounded-md bg-[#FACC15] px-3.5 py-1.5 text-xs font-bold tracking-wider text-[#12326B] uppercase shadow-sm sm:text-sm">
              Edição Especial de Lançamento
            </p>

            <h1 className="font-display text-[clamp(2.05rem,4.5vw,3.55rem)] leading-[1.08] font-bold tracking-tight text-[#0B4F9C]">
              100 atividades para seu pequeno aprender brincando!
            </h1>

            <p className="mt-5 text-lg leading-relaxed font-bold text-[#7E22CE] sm:text-xl">
              Um universo de diversão, criatividade e descobertas para crianças de 3 a 7 anos!
            </p>

            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg lg:mx-0">
              Chega de perder tempo procurando atividades diferentes na internet! Tenha 100
              atividades educativas organizadas em um único material.
            </p>

            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <button
                type="button"
                onClick={onExploreClick}
                className="font-display flex min-h-14 w-full cursor-pointer items-center justify-center gap-2.5 rounded-2xl bg-[#16A34A] px-6 py-3.5 text-center text-sm leading-snug font-bold tracking-wide text-white shadow-[0_6px_0_#15803D] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#15803D] active:translate-y-0.5 sm:w-auto sm:whitespace-nowrap sm:px-7 sm:py-4 sm:text-lg"
              >
                <span>QUERO CONHECER AS ATIVIDADES!</span>
                <ArrowDown className="h-5 w-5 shrink-0" />
              </button>
            </div>

            {/* Clean unboxed price overview line */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-sm font-bold text-slate-600 lg:justify-start">
              <span>PDF Digital</span>
              <span className="tabular-nums text-[#0284C7]">R$ 17,90</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>Kit Impresso</span>
              <span className="tabular-nums text-[#16A34A]">R$ 69,90</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>Premium</span>
              <span className="tabular-nums text-[#7E22CE]">R$ 129,90</span>
            </div>
          </div>

          {/* Right Cover Showcase Column */}
          <div className="relative mx-auto flex w-full max-w-md items-center justify-center lg:col-span-6 lg:max-w-lg">
            {/* Real sample sheets fanned subtly behind the original cover */}
            {previewLeft && (
              <div
                aria-hidden="true"
                className="absolute left-0 top-12 hidden w-40 -rotate-12 overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg sm:block lg:-left-2 lg:w-44"
              >
                <img
                  src={previewLeft.imageSrc}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="aspect-[3/4] w-full rounded-lg object-cover"
                />
              </div>
            )}

            {previewRight && (
              <div
                aria-hidden="true"
                className="absolute right-0 bottom-8 hidden w-40 rotate-10 overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg sm:block lg:-right-2 lg:w-44"
              >
                <img
                  src={previewRight.imageSrc}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="aspect-[3/4] w-full rounded-lg object-cover"
                />
              </div>
            )}

            {/* Main Original Cover */}
            <div className="relative z-10 w-[82%] max-w-[360px] overflow-hidden rounded-3xl border-4 border-white bg-sky-100 shadow-[0_24px_48px_-12px_rgba(11,79,156,0.35)]">
              {coverFailed ? (
                <div className="flex aspect-[3/4] flex-col items-center justify-center bg-gradient-to-br from-[#0EA5E9] to-[#7E22CE] p-6 text-center text-white">
                  <BookOpen className="mb-3 h-14 w-14" />
                  <p className="font-display text-2xl font-bold">Pequenos Gênios</p>
                  <p className="mt-1 text-sm font-semibold">100 Atividades para Aprender e Brincar</p>
                </div>
              ) : (
                <img
                  src={BRAND_COVERS.vertical}
                  alt="Capa oficial do material Pequenos Gênios — 100 atividades para aprender e brincar, para crianças de 3 a 7 anos"
                  referrerPolicy="no-referrer"
                  onError={() => setCoverFailed(true)}
                  className="aspect-[3/4] w-full object-cover"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
