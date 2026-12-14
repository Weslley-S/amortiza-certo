import { annualToMonthlyRate, roundCurrency } from './rates';
import { simulateSchedule } from './simulator';
import type {
  RentVsBuyInput,
  RentVsBuyMonthRow,
  RentVsBuyResult,
} from './rentVsBuyTypes';

/**
 * Simula mês a mês a evolução do patrimônio líquido comparando
 * comprar imóvel financiado vs. morar de aluguel investindo a diferença.
 */
export function simulateRentVsBuy(input: RentVsBuyInput): RentVsBuyResult {
  const downPaymentAmount = roundCurrency(
    Math.max(0, input.propertyValue) * (Math.max(0, input.downPaymentPercent) / 100),
  );
  const purchaseCostsAmount = roundCurrency(
    Math.max(0, input.propertyValue) * (Math.max(0, input.purchaseCostsPercent) / 100),
  );
  const loanAmount = roundCurrency(
    Math.max(0, input.propertyValue - downPaymentAmount),
  );
  const horizonMonths = Math.max(12, Math.round(input.horizonYears) * 12);

  const loanSummary = simulateSchedule(
    {
      loanAmount,
      annualInterestRate: input.annualInterestRate,
      totalMonths: Math.max(1, Math.round(input.loanTermMonths)),
      system: input.system,
      monthlyExtraPayment: 0,
      extraPaymentIntervalMonths: 1,
      lumpSumPayment: 0,
      lumpSumMonth: 1,
      recurringFgtsAmount: 0,
      reductionStrategy: 'TERM',
    },
    false,
  );
  const loanSchedule = loanSummary.schedule;

  const monthlyAppreciation = annualToMonthlyRate(input.annualPropertyAppreciation);
  const monthlyInvestmentRate = annualToMonthlyRate(input.annualInvestmentReturn);

  let currentPropertyValue = roundCurrency(Math.max(0, input.propertyValue));
  let currentRent = roundCurrency(Math.max(0, input.monthlyRent));
  let rentPortfolio = roundCurrency(downPaymentAmount + purchaseCostsAmount);
  let buySidePortfolio = 0;

  let totalRentPaid = 0;
  let totalLoanPaid = 0;
  let breakEvenMonth: number | null = null;
  const schedule: RentVsBuyMonthRow[] = [];

  for (let month = 1; month <= horizonMonths; month++) {
    if (month > 1 && (month - 1) % 12 === 0) {
      currentRent = roundCurrency(
        currentRent * (1 + input.annualRentAdjustment / 100),
      );
    }

    currentPropertyValue = roundCurrency(
      currentPropertyValue * (1 + monthlyAppreciation),
    );
    rentPortfolio = roundCurrency(rentPortfolio * (1 + monthlyInvestmentRate));
    buySidePortfolio = roundCurrency(
      buySidePortfolio * (1 + monthlyInvestmentRate),
    );

    const loanRow = loanSchedule[month - 1];
    const buyInstallment = loanRow ? loanRow.baseInstallment : 0;
    const remainingLoanBalance = loanRow ? loanRow.remainingBalance : 0;

    const diff = roundCurrency(buyInstallment - currentRent);
    if (diff > 0) {
      rentPortfolio = roundCurrency(rentPortfolio + diff);
    } else if (diff < 0) {
      buySidePortfolio = roundCurrency(buySidePortfolio + Math.abs(diff));
    }

    const buyNetWorth = roundCurrency(
      currentPropertyValue - remainingLoanBalance + buySidePortfolio,
    );
    const rentNetWorth = rentPortfolio;

    if (breakEvenMonth === null && buyNetWorth >= rentNetWorth) {
      breakEvenMonth = month;
    }

    totalRentPaid = roundCurrency(totalRentPaid + currentRent);
    totalLoanPaid = roundCurrency(totalLoanPaid + buyInstallment);

    schedule.push({
      month,
      buyInstallment,
      rentPaid: currentRent,
      propertyEstimatedValue: currentPropertyValue,
      remainingLoanBalance,
      buyNetWorth,
      rentNetWorth,
    });
  }

  const finalBuyNetWorth = schedule[schedule.length - 1]?.buyNetWorth ?? 0;
  const finalRentNetWorth = schedule[schedule.length - 1]?.rentNetWorth ?? 0;
  const netWorthDifference = roundCurrency(
    Math.abs(finalBuyNetWorth - finalRentNetWorth),
  );

  let winner: 'BUY' | 'RENT' | 'TIE' = 'TIE';
  if (finalBuyNetWorth > finalRentNetWorth + 1) {
    winner = 'BUY';
  } else if (finalRentNetWorth > finalBuyNetWorth + 1) {
    winner = 'RENT';
  }

  return {
    input,
    downPaymentAmount,
    purchaseCostsAmount,
    loanAmount,
    horizonMonths,
    finalBuyNetWorth,
    finalRentNetWorth,
    winner,
    netWorthDifference,
    totalRentPaid,
    totalLoanPaid,
    breakEvenMonth,
    schedule,
  };
}
