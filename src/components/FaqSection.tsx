import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/catalog';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="duvidas" className="scroll-mt-20 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-extrabold tracking-wide text-[#0284C7]">
            Perguntas frequentes
          </p>
          <h2 className="font-display mt-2 text-[clamp(1.75rem,3.4vw,2.5rem)] leading-tight font-bold text-[#0B4F9C]">
            Tire suas dúvidas antes de comprar
          </h2>
        </div>

        <div className="mt-10 divide-y divide-sky-100 rounded-3xl border border-sky-100 bg-[#F6FAFF] px-5 sm:px-7">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="py-1">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 py-4 text-left"
                >
                  <span className="font-display text-base font-bold text-[#12326B] sm:text-lg">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#0284C7] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="pb-5 pr-8 text-sm leading-relaxed text-slate-700 sm:text-base">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
