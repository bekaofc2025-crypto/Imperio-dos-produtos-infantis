import { Download, Package, ShieldCheck, MousePointerClick } from 'lucide-react';

const STEPS = [
  {
    number: '1',
    title: 'Escolha sua versão favorita',
    description:
      'Defina se prefere o PDF Digital, o Kit Impresso no envelope ou a Apostila Premium com capa plastificada e espiral.',
    color: 'bg-[#0284C7] text-white',
    icon: MousePointerClick,
  },
  {
    number: '2',
    title: 'Finalize seu pedido com segurança',
    description:
      'Siga para o checkout oficial da Cakto referente à versão escolhida e confira todos os dados antes de concluir.',
    color: 'bg-[#DB2777] text-white',
    icon: ShieldCheck,
  },
  {
    number: '3',
    title: 'Receba seu material',
    description:
      'No PDF a entrega é digital; nas versões físicas, o pedido entra em produção sob encomenda e segue para o seu endereço.',
    color: 'bg-[#16A34A] text-white',
    icon: Package,
  },
];

export function HowItWorksSection() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-extrabold tracking-wide text-[#DB2777]">Passo a passo</p>
          <h2 className="font-display mt-2 text-[clamp(1.75rem,3.4vw,2.5rem)] leading-tight font-bold text-[#0B4F9C]">
            Como funciona a compra?
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {STEPS.map((step) => {
            const StepIcon = step.icon;
            return (
              <div
                key={step.number}
                className="flex flex-col rounded-2xl border border-slate-200 bg-[#F6FAFF] p-6"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`font-display flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xl font-bold shadow-sm ${step.color}`}
                  >
                    {step.number}
                  </span>
                  <StepIcon className="h-5 w-5 text-slate-400" />
                </div>
                <h3 className="font-display mt-4 text-xl font-bold text-[#12326B]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Digital vs Physical clear explanation */}
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="flex items-start gap-4 rounded-2xl border border-sky-200 bg-sky-50 p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#0284C7] shadow-sm">
              <Download className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-[#0B4F9C]">
                Para quem escolher o PDF Digital
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-700">
                A entrega é 100% digital e online. Após a confirmação do pagamento, você recebe as
                instruções para acessar e baixar o arquivo PDF pronto para imprimir.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#16A34A] shadow-sm">
              <Package className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-[#14532D]">
                Para quem escolher produtos físicos
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-700">
                Tanto o Kit Impresso quanto a Apostila Premium são produzidos sob encomenda (prazo
                estimado de até 10 dias úteis) e enviados ao endereço cadastrado. O prazo de
                transporte e o frete são informados separadamente na compra.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
