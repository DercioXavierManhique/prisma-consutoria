'use client';

import { useState } from 'react';
import { marketTimeframes } from '@/lib/prismaData';

type TimeframeKey = '1M' | '3M' | '6M' | '1Y';

export default function MarketChart() {
  const [timeframe, setTimeframe] = useState<TimeframeKey>('6M');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const current = marketTimeframes[timeframe];
  const values = current.values;
  const minVal = Math.min(...values) - 3;
  const maxVal = Math.max(...values) + 3;

  const width = 500;
  const height = 170;
  const padX = 14;
  const padY = 18;

  const points = values.map((val, i) => {
    const x =
      values.length === 1
        ? width / 2
        : padX + (i / (values.length - 1)) * (width - padX * 2);
    const y =
      height -
      padY -
      ((val - minVal) / (maxVal - minVal || 1)) * (height - padY * 2);
    return { x, y, val, label: current.months[i] ?? '' };
  });

  const linePath = points
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');

  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${height} L ${points[0].x.toFixed(1)} ${height} Z`;

  const activePoint =
    hoveredIdx !== null && points[hoveredIdx]
      ? points[hoveredIdx]
      : points[points.length - 1];

  return (
    <div className="relative rounded-3xl border border-white/10 bg-[#111D31]/95 p-6 shadow-2xl shadow-blue-950/40 backdrop-blur-xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium tracking-[0.12em] text-white/45">
            Prisma Market Overview · Dados ilustrativos
          </p>
          <h3 className="mt-1 font-display text-lg font-semibold text-white">
            Market Intelligence
          </h3>
        </div>

        <div
          role="group"
          aria-label="Período de visualização"
          className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] p-1"
        >
          {(['1M', '3M', '6M', '1Y'] as TimeframeKey[]).map((tf) => (
            <button
              key={tf}
              type="button"
              onClick={() => {
                setTimeframe(tf);
                setHoveredIdx(null);
              }}
              className={`rounded-md px-2.5 py-1 font-mono text-xs font-medium whitespace-nowrap transition-colors duration-150 ${
                timeframe === tf
                  ? 'bg-blue-500 text-white'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
          <p className="text-xs text-white/50">Market Index</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-white tabular-nums">
            {activePoint.val.toFixed(2)}
          </p>
          <p className="mt-1 font-mono text-xs text-emerald-400 tabular-nums">
            {current.indexDelta} · {current.label}
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
          <p className="text-xs text-white/50">Portfolio Return</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-white tabular-nums">
            {current.portfolioReturn}
          </p>
          <p className="mt-1 font-mono text-xs text-emerald-400 tabular-nums">
            {current.portfolioDelta} vs benchmark
          </p>
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-4">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-white">Market Performance</p>
          <p className="font-mono text-xs text-blue-300 tabular-nums">
            {activePoint.label}: {activePoint.val.toFixed(2)} pts
          </p>
        </div>

        <div className="mt-4 h-44 w-full">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="h-full w-full overflow-visible"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="prismaChartFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
              </linearGradient>
            </defs>

            {[30, 70, 110, 150].map((y) => (
              <line
                key={y}
                x1="0"
                y1={y}
                x2={width}
                y2={y}
                stroke="white"
                strokeOpacity="0.08"
                strokeDasharray="4 5"
              />
            ))}

            <path d={areaPath} fill="url(#prismaChartFill)" />

            <path
              d={linePath}
              fill="none"
              stroke="#60A5FA"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {points.map((pt, idx) => {
              const isSelected =
                hoveredIdx === idx ||
                (hoveredIdx === null && idx === points.length - 1);
              return (
                <g key={pt.label + idx}>
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isSelected ? 5.5 : 3.5}
                    fill={isSelected ? '#93C5FD' : '#3B82F6'}
                    stroke="#0B1220"
                    strokeWidth="2"
                  />
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r="18"
                    fill="transparent"
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onClick={() => setHoveredIdx(idx)}
                  />
                </g>
              );
            })}
          </svg>
        </div>

        <div className="mt-3 flex justify-between font-mono text-[10px] text-white/45 tabular-nums">
          {current.months.map((m, idx) => (
            <button
              key={m}
              type="button"
              onClick={() => setHoveredIdx(idx)}
              className={`transition-colors ${
                hoveredIdx === idx ||
                (hoveredIdx === null && idx === current.months.length - 1)
                  ? 'font-semibold text-blue-300'
                  : 'hover:text-white/75'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-4 text-[11px] text-white/40">
        Valores meramente ilustrativos. Não representam dados de mercado reais.
      </p>
    </div>
  );
}