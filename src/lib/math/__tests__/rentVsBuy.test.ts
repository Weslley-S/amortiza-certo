import { describe, expect, it } from 'vitest';
import { simulateRentVsBuy } from '../rentVsBuy';
import type { RentVsBuyInput } from '../rentVsBuyTypes';

const defaultInput: RentVsBuyInput = {
  propertyValue: 400000,
  downPaymentPercent: 20,
  purchaseCostsPercent: 4,
  annualInterestRate: 9.8,
  loanTermMonths: 360,
  system: 'SAC',
  monthlyRent: 2000,
  annualRentAdjustment: 5.0,
  annualPropertyAppreciation: 5.0,
  annualInvestmentReturn: 9.5,
  horizonYears: 15,
};

describe('Motor Financeiro Alugar vs. Financiar', () => {
  it('Teste 1 (Entrada + Custos investidos no cenário Alugar): mês 1 parte da entrada + ITBI/registro rendendo juros', () => {
    const result = simulateRentVsBuy(defaultInput);
    const initialCapital = result.downPaymentAmount + result.purchaseCostsAmount;

    expect(result.downPaymentAmount).toBe(80000);
    expect(result.purchaseCostsAmount).toBe(16000);
    expect(result.schedule[0].rentNetWorth).toBeGreaterThan(initialCapital);
  });

  it('Teste 2 (Aluguel barato + Rendimento alto favorece Alugar): winner === RENT', () => {
    const result = simulateRentVsBuy({
      ...defaultInput,
      propertyValue: 500000,
      monthlyRent: 1500,
      annualInterestRate: 11.0,
      annualInvestmentReturn: 12.0,
      annualPropertyAppreciation: 3.0,
      horizonYears: 10,
    });

    expect(result.winner).toBe('RENT');
    expect(result.finalRentNetWorth).toBeGreaterThan(result.finalBuyNetWorth);
  });

  it('Teste 3 (Aluguel caro + Valorização alta favorece Comprar): winner === BUY e breakEvenMonth !== null', () => {
    const result = simulateRentVsBuy({
      ...defaultInput,
      propertyValue: 350000,
      monthlyRent: 3500,
      annualInterestRate: 8.0,
      annualInvestmentReturn: 7.0,
      annualPropertyAppreciation: 7.0,
      horizonYears: 20,
    });

    expect(result.winner).toBe('BUY');
    expect(result.finalBuyNetWorth).toBeGreaterThan(result.finalRentNetWorth);
    expect(result.breakEvenMonth).not.toBeNull();
  });

  it('Teste 4 (Reajuste anual do aluguel): mês 13 reflete exatamente annualRentAdjustment', () => {
    const result = simulateRentVsBuy({
      ...defaultInput,
      monthlyRent: 2000,
      annualRentAdjustment: 6.0,
    });

    expect(result.schedule[0].rentPaid).toBe(2000);
    expect(result.schedule[11].rentPaid).toBe(2000);
    expect(result.schedule[12].rentPaid).toBe(2120);
  });

  it('Teste 5 (Após quitação do financiamento): buyInstallment === 0 e remainingLoanBalance === 0', () => {
    const result = simulateRentVsBuy({
      ...defaultInput,
      loanTermMonths: 120,
      horizonYears: 15,
    });

    expect(result.horizonMonths).toBe(180);
    expect(result.schedule[119].remainingLoanBalance).toBe(0);
    expect(result.schedule[120].buyInstallment).toBe(0);
    expect(result.schedule[120].remainingLoanBalance).toBe(0);
    expect(result.schedule[179].buyInstallment).toBe(0);
    expect(result.schedule[179].remainingLoanBalance).toBe(0);
  });
});
