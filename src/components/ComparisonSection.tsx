import { COMPARISON_ROWS } from '../config/offers';

export function ComparisonSection() {
  return (
    <section
      id="comparacao"
      className="border-t border-sky-100 bg-[#F6FAFF] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-extrabold tracking-wide text-[#0284C7]">
            Comparação das versões
          </p>
          <h2 className="font-display mt-2 text-[clamp(1.75rem,3.4vw,2.5rem)] leading-tight font-bold text-[#0B4F9C]">
            Compare e escolha o formato ideal para sua família
          </h2>
        </div>

        <div className="mt-10 overflow-hidden rounded-3xl border border-sky-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-sky-100 bg-sky-50/70">
                  <th className="px-5 py-4 font-display text-base font-bold text-slate-600">
                    Característica
                  </th>
                  <th className="px-5 py-4 font-display text-base font-bold text-[#0284C7]">
                    PDF Digital
                  </th>
                  <th className="px-5 py-4 font-display text-base font-bold text-[#16A34A]">
                    Kit Impresso
                  </th>
                  <th className="bg-purple-50/80 px-5 py-4 font-display text-base font-bold text-[#7E22CE]">
                    Apostila Premium
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {COMPARISON_ROWS.map((row) => {
                  const isPriceRow = row.label === 'Preço de lançamento';
                  return (
                    <tr
                      key={row.label}
                      className={isPriceRow ? 'bg-sky-50/40 font-bold' : 'bg-white'}
                    >
                      <th
                        scope="row"
                        className="px-5 py-4 text-sm font-bold text-[#12326B] whitespace-nowrap"
                      >
                        {row.label}
                      </th>
                      <td
                        className={`px-5 py-4 ${
                          isPriceRow
                            ? 'font-display text-lg font-bold text-[#0284C7] tabular-nums'
                            : 'text-slate-700'
                        }`}
                      >
                        {row.digital}
                      </td>
                      <td
                        className={`px-5 py-4 ${
                          isPriceRow
                            ? 'font-display text-lg font-bold text-[#16A34A] tabular-nums'
                            : 'text-slate-700'
                        }`}
                      >
                        {row.impresso}
                      </td>
                      <td
                        className={`bg-purple-50/40 px-5 py-4 ${
                          isPriceRow
                            ? 'font-display text-lg font-bold text-[#7E22CE] tabular-nums'
                            : 'text-slate-700'
                        }`}
                      >
                        {row.premium}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
        <p className="mt-3 text-center text-xs text-slate-500 sm:hidden">
          Deslize a tabela para o lado para ver todas as versões.
        </p>
      </div>
    </section>
  );
}
