import { useState } from 'react';
import { BookOpen, Brain, Clock, Heart, Layers, Palette } from 'lucide-react';
import { BENEFITS_LIST, BenefitItem } from '../data/catalog';

function BenefitIcon({ iconKey }: { iconKey: BenefitItem['iconKey'] }) {
  switch (iconKey) {
    case 'brain':
      return <Brain className="h-6 w-6" />;
    case 'palette':
      return <Palette className="h-6 w-6" />;
    case 'clock':
      return <Clock className="h-6 w-6" />;
    case 'layers':
      return <Layers className="h-6 w-6" />;
    case 'heart':
      return <Heart className="h-6 w-6" />;
    case 'book':
      return <BookOpen className="h-6 w-6" />;
  }
}

export function BenefitsSection() {
  const [bannerFailed, setBannerFailed] = useState(false);

  return (
    <section
      id="beneficios"
      className="bg-paper-dots border-y border-sky-100 bg-[#F6FAFF] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-extrabold tracking-wide text-[#16A34A]">
            Benefícios das 100 atividades
          </p>
          <h2 className="font-display mt-2 text-[clamp(1.75rem,3.6vw,2.75rem)] leading-tight font-bold text-[#0B4F9C]">
            MAIS DIVERSÃO E APRENDIZADO NO DIA A DIA!
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
            Um apoio leve e prático para a rotina das famílias com crianças de 3 a 7 anos.
          </p>
        </div>

        {/* Horizontal cover artwork banner */}
        <div className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-3xl border-4 border-white bg-white shadow-[0_20px_40px_-16px_rgba(11,79,156,0.28)]">
          {bannerFailed ? (
            <div className="flex aspect-[6/5] items-center justify-center bg-gradient-to-r from-[#0EA5E9] via-[#9333EA] to-[#EC4899] p-6 text-center text-white">
              <p className="font-display text-2xl font-bold sm:text-3xl">
                Pequenos Gênios — 100 Atividades para Aprender e Brincar
              </p>
            </div>
          ) : (
            <img
              src="/assets/aistudio/Capa_Pequenos_G_nios__Aprender_e_Brincar_68eb5597.png"
              alt="Arte oficial do Pequenos Gênios mostrando crianças, animais, arco-íris, livros, lápis de cor e os destaques estimula o raciocínio, desenvolve a criatividade e aprende brincando"
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setBannerFailed(true)}
              className="block h-auto w-full object-contain"
            />
          )}
        </div>

        {/* 6 Benefits grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS_LIST.map((benefit) => (
            <div
              key={benefit.id}
              className="flex flex-col rounded-2xl border border-sky-100 bg-white p-6 shadow-sm"
            >
              <div
                className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${benefit.colorClass}`}
              >
                <BenefitIcon iconKey={benefit.iconKey} />
              </div>
              <h3 className="font-display text-xl font-bold text-[#12326B]">{benefit.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
