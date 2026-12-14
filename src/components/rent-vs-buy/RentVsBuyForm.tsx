import type { RentVsBuyInput } from '@/lib/math/rentVsBuyTypes';
import { CurrencyInput, NumericInput } from '@/components/common/NumericInput';
import { formatMonthsToYearsAndMonths } from '@/lib/utils/formatters';

interface RentVsBuyFormProps {
  input: RentVsBuyInput;
  onChange: (updated: RentVsBuyInput) => void;
}

const inputClass =
  'w-full h-[42px] rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-slate-900 font-medium focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 outline-none transition';

export default function RentVsBuyForm({ input, onChange }: RentVsBuyFormProps) {
  const updateField = <K extends keyof RentVsBuyInput>(
    key: K,
    value: RentVsBuyInput[K],
  ) => {
    onChange({ ...input, [key]: value });
  };

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      class="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-6"
      aria-label="Parâmetros Alugar vs. Financiar"
    >
      {/* Bloco 1: Dados da Compra / Financiamento */}
      <div class="space-y-4">
        <div>
          <h2 class="text-lg font-bold text-slate-900">
            1. Dados da Compra e Financiamento
          </h2>
          <p class="text-xs text-slate-500 mt-0.5">
            Informe o valor do imóvel, entrada, custos de documentação e condições do banco.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label
              htmlFor="rvb-property-value"
              class="block text-sm font-semibold text-slate-700 mb-1.5"
            >
              Valor do Imóvel (R$)
            </label>
            <CurrencyInput
              id="rvb-property-value"
              min={10000}
              max={50000000}
              value={input.propertyValue}
              onValueChange={(val) => updateField('propertyValue', val)}
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="rvb-down-payment"
              class="block text-sm font-semibold text-slate-700 mb-1.5"
            >
              Entrada (%)
            </label>
            <NumericInput
              id="rvb-down-payment"
              min={0}
              max={95}
              value={input.downPaymentPercent}
              onValueChange={(val) => updateField('downPaymentPercent', val)}
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="rvb-purchase-costs"
              class="block text-sm font-semibold text-slate-700 mb-1.5"
            >
              Custos ITBI e Cartório (%)
            </label>
            <NumericInput
              id="rvb-purchase-costs"
              min={0}
              max={15}
              value={input.purchaseCostsPercent}
              onValueChange={(val) => updateField('purchaseCostsPercent', val)}
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="rvb-interest-rate"
              class="block text-sm font-semibold text-slate-700 mb-1.5"
            >
              Taxa de Juros (% a.a.)
            </label>
            <NumericInput
              id="rvb-interest-rate"
              min={0.1}
              max={35}
              value={input.annualInterestRate}
              onValueChange={(val) => updateField('annualInterestRate', val)}
              className={inputClass}
            />
          </div>

          <div>
            <div class="flex items-center justify-between mb-1.5">
              <label
                htmlFor="rvb-loan-term"
                class="block text-sm font-semibold text-slate-700"
              >
                Prazo (Meses)
              </label>
              <span class="text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                {formatMonthsToYearsAndMonths(input.loanTermMonths)}
              </span>
            </div>
            <NumericInput
              id="rvb-loan-term"
              min={12}
              max={420}
              integerOnly={true}
              value={input.loanTermMonths}
              onValueChange={(val) => updateField('loanTermMonths', val)}
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="rvb-appreciation"
              class="block text-sm font-semibold text-slate-700 mb-1.5"
            >
              Valorização Anual do Imóvel (%)
            </label>
            <NumericInput
              id="rvb-appreciation"
              min={0}
              max={30}
              value={input.annualPropertyAppreciation}
              onValueChange={(val) =>
                updateField('annualPropertyAppreciation', val)
              }
              className={inputClass}
            />
          </div>
        </div>

        <div class="max-w-sm">
          <span class="block text-sm font-semibold text-slate-700 mb-1.5">
            Sistema de Amortização
          </span>
          <div
            role="group"
            aria-label="Sistema de amortização"
            class="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl border border-slate-200"
          >
            <button
              type="button"
              onClick={() => updateField('system', 'SAC')}
              aria-pressed={input.system === 'SAC'}
              class={`py-2 px-3 rounded-lg text-sm font-semibold transition-all ${
                input.system === 'SAC'
                  ? 'bg-white text-emerald-700 shadow-sm border border-emerald-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Tabela SAC
            </button>
            <button
              type="button"
              onClick={() => updateField('system', 'PRICE')}
              aria-pressed={input.system === 'PRICE'}
              class={`py-2 px-3 rounded-lg text-sm font-semibold transition-all ${
                input.system === 'PRICE'
                  ? 'bg-white text-emerald-700 shadow-sm border border-emerald-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Tabela Price
            </button>
          </div>
        </div>
      </div>

      {/* Bloco 2: Dados do Aluguel e Investimentos */}
      <div class="pt-5 border-t border-slate-200 space-y-4">
        <div>
          <h2 class="text-lg font-bold text-slate-900">
            2. Dados do Aluguel e Investimentos
          </h2>
          <p class="text-xs text-slate-500 mt-0.5">
            Compare com o valor de aluguel de um imóvel equivalente e o rendimento líquido das suas aplicações.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label
              htmlFor="rvb-monthly-rent"
              class="block text-sm font-semibold text-slate-700 mb-1.5"
            >
              Aluguel Mensal Inicial (R$)
            </label>
            <CurrencyInput
              id="rvb-monthly-rent"
              min={100}
              max={500000}
              value={input.monthlyRent}
              onValueChange={(val) => updateField('monthlyRent', val)}
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="rvb-rent-adjustment"
              class="block text-sm font-semibold text-slate-700 mb-1.5"
            >
              Reajuste Anual Aluguel (%)
            </label>
            <NumericInput
              id="rvb-rent-adjustment"
              min={0}
              max={30}
              value={input.annualRentAdjustment}
              onValueChange={(val) => updateField('annualRentAdjustment', val)}
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="rvb-investment-return"
              class="block text-sm font-semibold text-slate-700 mb-1.5"
            >
              Rendimento Líquido (% a.a.)
            </label>
            <NumericInput
              id="rvb-investment-return"
              min={0}
              max={35}
              value={input.annualInvestmentReturn}
              onValueChange={(val) => updateField('annualInvestmentReturn', val)}
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="rvb-horizon-years"
              class="block text-sm font-semibold text-slate-700 mb-1.5"
            >
              Horizonte (Anos)
            </label>
            <NumericInput
              id="rvb-horizon-years"
              min={1}
              max={30}
              integerOnly={true}
              value={input.horizonYears}
              onValueChange={(val) => updateField('horizonYears', val)}
              className={inputClass}
            />
          </div>
        </div>
      </div>
    </form>
  );
}
