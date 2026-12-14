import type { RentVsBuyResult } from '@/lib/math/rentVsBuyTypes';
import {
  formatBRL,
  formatMonthsToYearsAndMonths,
} from '@/lib/utils/formatters';

interface RentVsBuySummaryProps {
  result: RentVsBuyResult;
}

export default function RentVsBuySummary({ result }: RentVsBuySummaryProps) {
  const {
    input,
    downPaymentAmount,
    purchaseCostsAmount,
    loanAmount,
    finalBuyNetWorth,
    finalRentNetWorth,
    winner,
    netWorthDifference,
    totalRentPaid,
    totalLoanPaid,
    breakEvenMonth,
  } = result;

  const isBuyWinner = winner === 'BUY';
  const isRentWinner = winner === 'RENT';

  const bannerClasses = isBuyWinner
    ? 'border-emerald-200 bg-emerald-50/80 text-emerald-900'
    : isRentWinner
      ? 'border-sky-200 bg-sky-50/80 text-sky-900'
      : 'border-slate-200 bg-slate-100 text-slate-900';

  const badgeClasses = isBuyWinner
    ? 'bg-emerald-600 text-white'
    : isRentWinner
      ? 'bg-sky-600 text-white'
      : 'bg-slate-600 text-white';

  const verdictLabel = isBuyWinner
    ? 'Comprar Financiado vence'
    : isRentWinner
      ? 'Alugar e Investir vence'
      : 'Empate técnico';

  return (
    <section aria-label="Resumo Alugar vs. Financiar" class="space-y-4">
      {/* Banner de Veredito */}
      <div
        class={`rounded-2xl border p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${bannerClasses}`}
      >
        <div class="space-y-1.5">
          <span
            class={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${badgeClasses}`}
          >
            {verdictLabel}
          </span>
          <p class="text-base sm:text-lg font-bold">
            {winner === 'TIE'
              ? `Em ${input.horizonYears} anos, ambos os cenários terminam com patrimônio equivalente.`
              : `Em ${input.horizonYears} anos, essa opção gera ${formatBRL(netWorthDifference)} a mais de patrimônio líquido.`}
          </p>
          <p class="text-xs opacity-80">
            Entrada de {formatBRL(downPaymentAmount)} + custos iniciais de{' '}
            {formatBRL(purchaseCostsAmount)} · Valor financiado:{' '}
            {formatBRL(loanAmount)}
          </p>
        </div>
      </div>

      {/* 4 Cards Principais */}
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 shadow-sm">
          <p class="text-xs font-semibold uppercase tracking-wider text-emerald-800">
            Patrimônio Comprando
          </p>
          <p class="mt-2 text-2xl font-extrabold text-emerald-700 tracking-tight">
            {formatBRL(finalBuyNetWorth)}
          </p>
          <p class="mt-1.5 text-xs text-emerald-900/80">
            Imóvel valorizado menos saldo devedor + sobras investidas
          </p>
        </div>

        <div class="rounded-2xl border border-sky-200 bg-sky-50/60 p-5 shadow-sm">
          <p class="text-xs font-semibold uppercase tracking-wider text-sky-800">
            Patrimônio Alugando
          </p>
          <p class="mt-2 text-2xl font-extrabold text-sky-700 tracking-tight">
            {formatBRL(finalRentNetWorth)}
          </p>
          <p class="mt-1.5 text-xs text-sky-900/80">
            Entrada + ITBI + diferenças mensais investidas
          </p>
        </div>

        <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p class="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Ponto de Equilíbrio
          </p>
          <p class="mt-2 text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            {breakEvenMonth !== null
              ? formatMonthsToYearsAndMonths(breakEvenMonth)
              : 'Não atingido'}
          </p>
          <p class="mt-1.5 text-xs text-slate-500">
            {breakEvenMonth !== null
              ? 'Momento em que comprar supera alugar'
              : `No horizonte de ${input.horizonYears} anos`}
          </p>
        </div>

        <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p class="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Desembolso no Período
          </p>
          <p class="mt-2 text-sm font-bold text-slate-900">
            Financiamento: {formatBRL(totalLoanPaid)}
          </p>
          <p class="mt-1 text-sm font-bold text-sky-700">
            Aluguel: {formatBRL(totalRentPaid)}
          </p>
          <p class="mt-1 text-xs text-slate-500">
            Soma acumulada em {result.horizonMonths} meses
          </p>
        </div>
      </div>
    </section>
  );
}
