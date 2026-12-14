import type { RentVsBuyMonthRow } from '@/lib/math/rentVsBuyTypes';

interface RentVsBuyChartProps {
  schedule: RentVsBuyMonthRow[];
  horizonMonths: number;
}

function formatCompactBRL(value: number): string {
  if (Math.abs(value) >= 1_000_000) {
    return `R$ ${(value / 1_000_000).toFixed(1).replace('.', ',')}M`;
  }
  if (Math.abs(value) >= 1_000) {
    return `R$ ${Math.round(value / 1_000)}k`;
  }
  return `R$ ${Math.round(value)}`;
}

export default function RentVsBuyChart({
  schedule,
  horizonMonths,
}: RentVsBuyChartProps) {
  if (schedule.length === 0) {
    return null;
  }

  let maxNetWorth = 1;
  for (const row of schedule) {
    if (row.buyNetWorth > maxNetWorth) maxNetWorth = row.buyNetWorth;
    if (row.rentNetWorth > maxNetWorth) maxNetWorth = row.rentNetWorth;
  }

  const width = 700;
  const height = 280;
  const padLeft = 72;
  const padRight = 20;
  const padTop = 16;
  const padBottom = 32;
  const plotWidth = width - padLeft - padRight;
  const plotHeight = height - padTop - padBottom;

  const safeMaxMonths = Math.max(1, horizonMonths);

  const toX = (month: number) => padLeft + (month / safeMaxMonths) * plotWidth;
  const toY = (val: number) =>
    padTop + (1 - Math.min(1, Math.max(0, val / maxNetWorth))) * plotHeight;

  const buyPoints = schedule
    .map((r) => `${toX(r.month).toFixed(1)},${toY(r.buyNetWorth).toFixed(1)}`)
    .join(' ');

  const rentPoints = schedule
    .map((r) => `${toX(r.month).toFixed(1)},${toY(r.rentNetWorth).toFixed(1)}`)
    .join(' ');

  const gridLevels = [1, 0.75, 0.5, 0.25, 0];
  const midMonth = Math.round(safeMaxMonths / 2);

  return (
    <section
      aria-label="Gráfico comparativo de patrimônio líquido"
      class="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm"
    >
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <div>
          <h3 class="text-base font-bold text-slate-900">
            Evolução do Patrimônio Líquido
          </h3>
          <p class="text-xs text-slate-500">
            Comparação entre o patrimônio acumulado comprando financiado vs. alugando e investindo.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-700">
          <div class="flex items-center gap-1.5">
            <span
              class="inline-block w-5 border-t-2 border-emerald-600"
              aria-hidden="true"
            />
            <span>Comprar Financiado</span>
          </div>
          <div class="flex items-center gap-1.5">
            <span
              class="inline-block w-5 border-t-2 border-sky-600"
              aria-hidden="true"
            />
            <span>Alugar e Investir</span>
          </div>
        </div>
      </div>

      <svg
        viewBox="0 0 700 280"
        class="w-full h-auto overflow-visible"
        role="img"
        aria-label="Gráfico de evolução do patrimônio líquido: Comprar vs Alugar"
      >
        {gridLevels.map((level) => {
          const y = toY(maxNetWorth * level);
          return (
            <g key={level}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke="#e2e8f0"
                stroke-width="1"
              />
              <text
                x={padLeft - 8}
                y={y + 4}
                text-anchor="end"
                fill="#64748b"
                font-size="11"
              >
                {formatCompactBRL(maxNetWorth * level)}
              </text>
            </g>
          );
        })}

        <text
          x={toX(1)}
          y={height - 8}
          text-anchor="start"
          fill="#64748b"
          font-size="11"
        >
          Mês 1
        </text>
        {safeMaxMonths > 2 && (
          <text
            x={toX(midMonth)}
            y={height - 8}
            text-anchor="middle"
            fill="#64748b"
            font-size="11"
          >
            Ano {Math.round(midMonth / 12)}
          </text>
        )}
        <text
          x={toX(safeMaxMonths)}
          y={height - 8}
          text-anchor="end"
          fill="#64748b"
          font-size="11"
        >
          Ano {Math.round(safeMaxMonths / 12)}
        </text>

        <polyline
          fill="none"
          stroke="#0284c7"
          stroke-width="2.6"
          stroke-linecap="round"
          stroke-linejoin="round"
          points={rentPoints}
        />

        <polyline
          fill="none"
          stroke="#059669"
          stroke-width="2.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          points={buyPoints}
        />
      </svg>
    </section>
  );
}
