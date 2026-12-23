import { useState } from 'react';
import { ARCHITECTURE_LAYERS } from '../data/site';

interface ArchitectureDiagramProps {
  surface?: 'dark' | 'light';
}

export function ArchitectureDiagram({ surface = 'light' }: ArchitectureDiagramProps) {
  const [selectedId, setSelectedId] = useState<string>(ARCHITECTURE_LAYERS[1].id);
  const selected =
    ARCHITECTURE_LAYERS.find((layer) => layer.id === selectedId) ?? ARCHITECTURE_LAYERS[0];

  const isLight = surface === 'light';
  const panelBg = isLight ? 'bg-[#E6DAC8] border-[#C9BBA7]' : 'bg-[#171921] border-[#262A35]';
  const textPrimary = isLight ? 'text-[#101116]' : 'text-[#F1E8DC]';
  const textMuted = isLight ? 'text-[#484F5B]' : 'text-[#A6ACB6]';
  const buttonIdle = isLight
    ? 'border-[#C9BBA7] bg-[#F1E8DC] text-[#1D212A] hover:border-[#A85B36]'
    : 'border-[#262A35] bg-[#101116] text-[#D8D1C7] hover:border-[#D77942]';
  const buttonActive = isLight
    ? 'border-[#101116] bg-[#101116] text-[#F1E8DC]'
    : 'border-[#D77942] bg-[#1E222E] text-[#F1E8DC]';

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      {/* Interactive stacked architecture plates */}
      <div className="space-y-3 lg:col-span-6" role="tablist" aria-label="Copper Linux architecture layers">
        {ARCHITECTURE_LAYERS.map((layer, index) => {
          const active = layer.id === selected.id;
          return (
            <button
              key={layer.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedId(layer.id)}
              className={`group flex w-full items-center justify-between gap-4 rounded-sm border px-5 py-4 text-left transition-colors ${
                active ? buttonActive : buttonIdle
              }`}
            >
              <div className="flex items-center gap-4 min-w-0">
                <span
                  className="font-mono text-xs tabular-nums shrink-0"
                  style={{ color: active ? layer.accent : isLight ? '#5C6370' : '#89919D' }}
                >
                  {String(ARCHITECTURE_LAYERS.length - index).padStart(2, '0')}
                </span>
                <div className="min-w-0">
                  <div className="font-display text-base font-semibold tracking-tight">
                    {layer.label}
                  </div>
                  <div
                    className={`mt-0.5 text-xs ${
                      active ? 'text-[#C8C2B8]' : textMuted
                    }`}
                  >
                    {layer.originLabel}
                  </div>
                </div>
              </div>
              <span
                aria-hidden="true"
                className="h-3 w-8 shrink-0 rounded-[1px]"
                style={{ backgroundColor: layer.accent, opacity: active ? 1 : 0.6 }}
              />
            </button>
          );
        })}

        {/* Quiet unboxed legend */}
        <div className={`flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-xs ${textMuted}`}>
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-[1px] bg-[#D77942]" aria-hidden="true" />
            Copper-developed tooling
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-[1px] bg-[#54B6A6]" aria-hidden="true" />
            Ingot package layer
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-[1px] bg-[#F1BA55]" aria-hidden="true" />
            Upstream core services
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-[1px] bg-[#A995D6]" aria-hidden="true" />
            Graphical sessions
          </span>
        </div>
      </div>

      {/* Layer detail specification panel */}
      <div
        role="tabpanel"
        className={`rounded-sm border p-7 sm:p-8 lg:col-span-6 ${panelBg}`}
      >
        <div className="flex items-center gap-3 text-xs font-medium">
          <span
            className="h-2 w-6 rounded-[1px]"
            style={{ backgroundColor: selected.accent }}
            aria-hidden="true"
          />
          <span className={textMuted}>{selected.originLabel}</span>
        </div>

        <h3 className={`mt-4 font-display text-2xl font-semibold tracking-tight ${textPrimary}`}>
          {selected.label}
        </h3>
        <p className={`mt-3 text-[15px] leading-relaxed ${textMuted}`}>
          {selected.summary}
        </p>

        <ul className={`mt-6 space-y-3 border-t pt-6 ${isLight ? 'border-[#C9BBA7]' : 'border-[#262A35]'}`}>
          {selected.details.map((detail) => (
            <li key={detail} className={`flex items-start gap-3 text-sm leading-relaxed ${textPrimary}`}>
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[1px]"
                style={{ backgroundColor: selected.accent }}
                aria-hidden="true"
              />
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
