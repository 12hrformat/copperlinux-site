import { useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import { INGOT_TERMINAL_SCENARIOS } from '../data/packages';

interface IngotTerminalProps {
  compact?: boolean;
}

export function IngotTerminal({ compact = false }: IngotTerminalProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const scenarios = compact ? INGOT_TERMINAL_SCENARIOS.slice(0, 3) : INGOT_TERMINAL_SCENARIOS;
  const active = scenarios[selectedIdx] ?? scenarios[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(active.command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-sm border border-[#262A35] bg-[#090B10]">
      {/* Command switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#262A35] bg-[#13161E] px-4 py-3">
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Ingot command examples">
          {scenarios.map((scenario, idx) => {
            const label = scenario.command.replace(/^sudo\s+/, '');
            const isActive = idx === selectedIdx;
            return (
              <button
                key={scenario.command}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedIdx(idx)}
                className={`whitespace-nowrap shrink-0 rounded-sm px-2.5 py-1.5 font-mono text-xs transition-colors ${
                  isActive
                    ? 'bg-[#54B6A6]/20 text-[#8FE0D2]'
                    : 'text-[#9DA4B0] hover:bg-[#1C202B] hover:text-[#F1E8DC]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSelectedIdx((prev) => (prev + 1) % scenarios.length)}
            aria-label="Cycle to next command example"
            className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-[#9DA4B0] transition-colors hover:bg-[#1C202B] hover:text-[#F1E8DC]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-sm px-2.5 py-1 text-xs font-medium text-[#D6CFC5] transition-colors hover:bg-[#1C202B] hover:text-[#F1E8DC]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#54B6A6]" aria-hidden="true" />
                <span className="text-[#54B6A6]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Simulated terminal transcript */}
      <div className="p-5 font-mono text-[13px] leading-7 sm:p-6">
        <div className="flex items-baseline gap-2 text-[#F1E8DC]">
          <span className="text-[#54B6A6] select-none" aria-hidden="true">$</span>
          <span>{active.command}</span>
        </div>
        <div className="mt-3 space-y-1 text-[#A7B0BC]">
          {active.output.map((line) => (
            <div key={line} className="whitespace-pre-wrap break-words">
              {line}
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-[#262A35] bg-[#0D0F15] px-5 py-3 text-xs text-[#89919D] sm:px-6">
        Illustrative transcript: {active.description}
      </div>
    </div>
  );
}
