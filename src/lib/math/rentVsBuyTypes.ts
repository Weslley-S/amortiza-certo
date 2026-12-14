import type { AmortizationSystem } from './types';

export interface RentVsBuyInput {
  propertyValue: number;              // Valor do imóvel (R$) - ex: 400000
  downPaymentPercent: number;         // Percentual de entrada (%) - ex: 20
  purchaseCostsPercent: number;       // Custos de compra ITBI + Cartório (%) - ex: 4
  annualInterestRate: number;         // Taxa efetiva anual do financiamento (%) - ex: 9.8
  loanTermMonths: number;             // Prazo do financiamento (meses) - ex: 360
  system: AmortizationSystem;         // 'SAC' | 'PRICE'
  monthlyRent: number;                // Valor do aluguel mensal inicial (R$) - ex: 2000
  annualRentAdjustment: number;       // Reajuste anual do aluguel / inflação (%) - ex: 5.0
  annualPropertyAppreciation: number; // Valorização anual estimada do imóvel (%) - ex: 5.0
  annualInvestmentReturn: number;     // Rendimento líquido anual dos investimentos (%) - ex: 9.5
  horizonYears: number;               // Horizonte de comparação (anos, 1 a 30) - ex: 15
}

export interface RentVsBuyMonthRow {
  month: number;
  buyInstallment: number;             // Prestação paga no mês (0 se já quitado)
  rentPaid: number;                   // Aluguel pago no mês (reajustado a cada 12 meses)
  propertyEstimatedValue: number;     // Valor de mercado estimado do imóvel no mês
  remainingLoanBalance: number;       // Saldo devedor restante no mês
  buyNetWorth: number;                // Patrimônio líquido comprando (imóvel - saldo + excedente investido se parcela < aluguel)
  rentNetWorth: number;               // Patrimônio líquido alugando (carteira investida acumulada)
}

export interface RentVsBuyResult {
  input: RentVsBuyInput;
  downPaymentAmount: number;
  purchaseCostsAmount: number;
  loanAmount: number;
  horizonMonths: number;
  finalBuyNetWorth: number;
  finalRentNetWorth: number;
  winner: 'BUY' | 'RENT' | 'TIE';
  netWorthDifference: number;         // Math.abs(finalBuyNetWorth - finalRentNetWorth)
  totalRentPaid: number;
  totalLoanPaid: number;
  breakEvenMonth: number | null;      // Primeiro mês em que buyNetWorth >= rentNetWorth (ou null se nunca ocorrer)
  schedule: RentVsBuyMonthRow[];
}
