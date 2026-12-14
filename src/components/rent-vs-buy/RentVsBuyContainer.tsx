import { useState } from 'preact/hooks';
import { simulateRentVsBuy } from '@/lib/math/rentVsBuy';
import type { RentVsBuyInput } from '@/lib/math/rentVsBuyTypes';
import RentVsBuyChart from './RentVsBuyChart';
import RentVsBuyForm from './RentVsBuyForm';
import RentVsBuySummary from './RentVsBuySummary';

const INITIAL_INPUT: RentVsBuyInput = {
  propertyValue: 400000,
  downPaymentPercent: 20,
  purchaseCostsPercent: 4,
  annualInterestRate: 9.8,
  loanTermMonths: 360,
  system: 'SAC',
  monthlyRent: 2000,
  annualRentAdjustment: 5,
  annualPropertyAppreciation: 5,
  annualInvestmentReturn: 9.5,
  horizonYears: 15,
};

export default function RentVsBuyContainer() {
  const [input, setInput] = useState<RentVsBuyInput>(INITIAL_INPUT);
  const result = simulateRentVsBuy(input);

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <div class="space-y-6">
      <RentVsBuyForm input={input} onChange={setInput} />

      <div class="flex flex-wrap items-center justify-end gap-3 print:hidden">
        <button
          type="button"
          onClick={handlePrint}
          class="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 transition-colors"
        >
          Imprimir / Salvar PDF
        </button>
      </div>

      <RentVsBuySummary result={result} />

      <RentVsBuyChart
        schedule={result.schedule}
        horizonMonths={result.horizonMonths}
      />
    </div>
  );
}
