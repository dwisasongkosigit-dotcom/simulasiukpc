import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Calculator, X, Copy, Check, Delete, History, RotateCcw } from 'lucide-react';

interface VirtualCalculatorProps {
  isOpen: boolean;
  onClose: () => void;
}

interface TapeEntry {
  expression: string;
  result: string;
  raw: number;
}

// Safe arithmetic expression parser (supports +, -, *, /, %, parentheses)
function evaluateExpression(expr: string): number | null {
  const sanitized = expr
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/\s+/g, '');

  if (!sanitized || !/^[0-9+\-*/().%]+$/.test(sanitized)) {
    return null;
  }

  // Handle percentage suffix e.g. 22% -> (22/100)
  const normalized = sanitized.replace(/(\d+(?:\.\d+)?)%/g, '($1/100)');

  try {
    const tokens: (string | number)[] = [];
    let i = 0;
    while (i < normalized.length) {
      const ch = normalized[i];
      if ('+-*/()'.includes(ch)) {
        // Handle unary minus
        if (
          ch === '-' &&
          (tokens.length === 0 ||
            (typeof tokens[tokens.length - 1] === 'string' &&
              '+-*/('.includes(tokens[tokens.length - 1] as string)))
        ) {
          let numStr = '-';
          i++;
          while (i < normalized.length && /[0-9.]/.test(normalized[i])) {
            numStr += normalized[i];
            i++;
          }
          if (numStr === '-') return null;
          tokens.push(parseFloat(numStr));
          continue;
        }
        tokens.push(ch);
        i++;
      } else if (/[0-9.]/.test(ch)) {
        let numStr = '';
        while (i < normalized.length && /[0-9.]/.test(normalized[i])) {
          numStr += normalized[i];
          i++;
        }
        const parsed = parseFloat(numStr);
        if (Number.isNaN(parsed)) return null;
        tokens.push(parsed);
      } else {
        return null;
      }
    }

    let pos = 0;

    const parseExpr = (): number => {
      let val = parseTerm();
      while (pos < tokens.length && (tokens[pos] === '+' || tokens[pos] === '-')) {
        const op = tokens[pos++];
        const rhs = parseTerm();
        val = op === '+' ? val + rhs : val - rhs;
      }
      return val;
    };

    const parseTerm = (): number => {
      let val = parseFactor();
      while (pos < tokens.length && (tokens[pos] === '*' || tokens[pos] === '/')) {
        const op = tokens[pos++];
        const rhs = parseFactor();
        if (op === '/') {
          if (rhs === 0) throw new Error('Division by zero');
          val = val / rhs;
        } else {
          val = val * rhs;
        }
      }
      return val;
    };

    const parseFactor = (): number => {
      if (tokens[pos] === '(') {
        pos++;
        const val = parseExpr();
        if (tokens[pos] !== ')') throw new Error('Missing closing paren');
        pos++;
        return val;
      }
      if (typeof tokens[pos] === 'number') {
        return tokens[pos++] as number;
      }
      throw new Error('Unexpected token');
    };

    const result = parseExpr();
    if (pos !== tokens.length || !Number.isFinite(result)) {
      return null;
    }
    return result;
  } catch {
    return null;
  }
}

function formatNumberDisplay(num: number): string {
  if (!Number.isFinite(num)) return 'Error';
  // Avoid floating point noise like 0.30000000000000004
  const rounded = Math.round(num * 1e10) / 1e10;
  return new Intl.NumberFormat('id-ID', {
    maximumFractionDigits: 6,
  }).format(rounded);
}

export const VirtualCalculator: React.FC<VirtualCalculatorProps> = ({ isOpen, onClose }) => {
  const [expression, setExpression] = useState<string>('');
  const [displayValue, setDisplayValue] = useState<string>('0');
  const [lastResult, setLastResult] = useState<number | null>(null);
  const [memory, setMemory] = useState<number>(0);
  const [tape, setTape] = useState<TapeEntry[]>([]);
  const [showTape, setShowTape] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  // Draggable state for desktop
  const [position, setPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const draggingRef = useRef<{ active: boolean; startX: number; startY: number; origX: number; origY: number }>({
    active: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
  });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!draggingRef.current.active) return;
      const dx = e.clientX - draggingRef.current.startX;
      const dy = e.clientY - draggingRef.current.startY;
      setPosition({
        x: draggingRef.current.origX + dx,
        y: draggingRef.current.origY + dy,
      });
    };
    const handleMouseUp = () => {
      draggingRef.current.active = false;
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  const handleDragStart = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('button')) return;
    draggingRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: position.x,
      origY: position.y,
    };
  };

  const appendToken = useCallback(
    (token: string) => {
      setErrorMsg('');
      const isOperator = ['+', '-', '×', '÷'].includes(token);

      if (lastResult !== null && expression === '' && isOperator) {
        const nextExpr = `${lastResult}${token}`;
        setExpression(nextExpr);
        setDisplayValue(nextExpr);
        setLastResult(null);
        return;
      }

      if (lastResult !== null && expression === '' && !isOperator) {
        setLastResult(null);
        setExpression(token);
        setDisplayValue(token);
        return;
      }

      const nextExpr = expression + token;
      setExpression(nextExpr);
      setDisplayValue(nextExpr);
    },
    [expression, lastResult]
  );

  const handleClearAll = useCallback(() => {
    setExpression('');
    setDisplayValue('0');
    setLastResult(null);
    setErrorMsg('');
  }, []);

  const handleBackspace = useCallback(() => {
    setErrorMsg('');
    if (!expression) {
      setDisplayValue('0');
      return;
    }
    const next = expression.slice(0, -1);
    setExpression(next);
    setDisplayValue(next || '0');
  }, [expression]);

  const handleCalculate = useCallback(() => {
    if (!expression) return;
    const res = evaluateExpression(expression);
    if (res === null) {
      setErrorMsg('Ekspresi tidak valid');
      return;
    }
    const formatted = formatNumberDisplay(res);
    setTape((prev) => [{ expression, result: formatted, raw: res }, ...prev].slice(0, 8));
    setDisplayValue(formatted);
    setLastResult(res);
    setExpression('');
    setErrorMsg('');
  }, [expression]);

  const handleCopy = () => {
    const valToCopy = lastResult !== null ? String(Math.round(lastResult * 1e10) / 1e10) : displayValue;
    navigator.clipboard?.writeText(valToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const applyTaxRate = (ratePercent: number) => {
    const current = expression ? evaluateExpression(expression) : lastResult;
    if (current === null) return;
    const taxVal = current * (ratePercent / 100);
    const exprLabel = `${formatNumberDisplay(current)} × ${ratePercent}%`;
    const formatted = formatNumberDisplay(taxVal);
    setTape((prev) => [{ expression: exprLabel, result: formatted, raw: taxVal }, ...prev].slice(0, 8));
    setDisplayValue(formatted);
    setLastResult(taxVal);
    setExpression('');
    setErrorMsg('');
  };

  const handleMemory = (action: 'MC' | 'MR' | 'M+' | 'M-') => {
    if (action === 'MC') {
      setMemory(0);
      return;
    }
    if (action === 'MR') {
      const memStr = String(memory);
      setExpression((prev) => prev + memStr);
      setDisplayValue((prev) => (prev === '0' ? memStr : prev + memStr));
      return;
    }
    const currentVal = expression ? evaluateExpression(expression) : lastResult ?? 0;
    if (currentVal === null) return;
    if (action === 'M+') setMemory((m) => m + currentVal);
    if (action === 'M-') setMemory((m) => m - currentVal);
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      // Ignore keyboard shortcuts if user is typing in an input/textarea
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key >= '0' && e.key <= '9') {
        e.preventDefault();
        appendToken(e.key);
      } else if (e.key === '.') {
        e.preventDefault();
        appendToken('.');
      } else if (e.key === '+') {
        e.preventDefault();
        appendToken('+');
      } else if (e.key === '-') {
        e.preventDefault();
        appendToken('-');
      } else if (e.key === '*') {
        e.preventDefault();
        appendToken('×');
      } else if (e.key === '/') {
        e.preventDefault();
        appendToken('÷');
      } else if (e.key === '(' || e.key === ')' || e.key === '%') {
        e.preventDefault();
        appendToken(e.key);
      } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        handleCalculate();
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleBackspace();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, appendToken, handleCalculate, handleBackspace, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed bottom-4 right-4 z-50 w-[340px] max-w-[calc(100vw-2rem)] bg-white border border-slate-300 rounded-xl shadow-2xl overflow-hidden select-none"
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
      }}
      role="dialog"
      aria-label="Kalkulator Virtual UKP"
    >
      {/* Header / Drag Handle */}
      <div
        onMouseDown={handleDragStart}
        className="flex items-center justify-between px-4 py-2.5 bg-slate-900 text-white cursor-move"
      >
        <div className="flex items-center gap-2">
          <Calculator className="w-4 h-4 text-blue-300" />
          <span className="text-xs font-semibold tracking-wide whitespace-nowrap">
            Kalkulator Pajak UKP
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setShowTape((v) => !v)}
            title="Riwayat Perhitungan"
            className={`p-1.5 rounded hover:bg-slate-700 transition-colors ${
              showTape ? 'bg-slate-700 text-blue-300' : 'text-slate-300'
            }`}
          >
            <History className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setPosition({ x: 0, y: 0 })}
            title="Reset Posisi"
            className="p-1.5 rounded text-slate-300 hover:bg-slate-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup Kalkulator"
            className="p-1.5 rounded text-slate-300 hover:bg-red-600 hover:text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Display Screen */}
      <div className="p-4 bg-slate-50 border-b border-slate-200">
        <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono mb-1 min-h-[16px]">
          <span className="truncate">
            {memory !== 0 ? `M = ${formatNumberDisplay(memory)}` : 'Siap menghitung'}
          </span>
          {errorMsg && <span className="text-red-600 font-medium">{errorMsg}</span>}
        </div>
        <div className="flex items-end justify-between gap-2">
          <div className="flex-1 overflow-x-auto text-right">
            {expression && lastResult === null && (
              <div className="text-xs font-mono text-slate-500 truncate mb-0.5 tabular-nums">
                {expression}
              </div>
            )}
            <div className="text-2xl font-mono font-semibold text-slate-900 tabular-nums tracking-tight break-all">
              {displayValue}
            </div>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            title="Salin angka"
            className="p-1.5 text-slate-500 hover:text-blue-700 hover:bg-blue-50 rounded transition-colors shrink-0"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Optional History Tape */}
      {showTape && (
        <div className="max-h-36 overflow-y-auto bg-slate-100 border-b border-slate-200 px-3 py-2 space-y-1.5">
          {tape.length === 0 ? (
            <p className="text-xs text-slate-500 text-center py-2">Belum ada riwayat hitung.</p>
          ) : (
            tape.map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setExpression(String(item.raw));
                  setDisplayValue(item.result);
                  setLastResult(item.raw);
                }}
                className="w-full text-right px-2 py-1 rounded hover:bg-white transition-colors block"
              >
                <div className="text-[11px] font-mono text-slate-500 tabular-nums truncate">
                  {item.expression} =
                </div>
                <div className="text-xs font-mono font-semibold text-slate-800 tabular-nums">
                  {item.result}
                </div>
              </button>
            ))
          )}
        </div>
      )}

      {/* Quick Tax Rates Row */}
      <div className="px-3 pt-2.5 pb-1 grid grid-cols-4 gap-1.5 bg-white">
        <button
          type="button"
          onClick={() => applyTaxRate(22)}
          className="py-1 text-[11px] font-mono font-medium text-blue-800 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded transition-colors"
          title="Hitung 22% (Tarif Umum PPh Badan)"
        >
          ×22%
        </button>
        <button
          type="button"
          onClick={() => applyTaxRate(11)}
          className="py-1 text-[11px] font-mono font-medium text-blue-800 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded transition-colors"
          title="Hitung 11% (Tarif Fasilitas 31E)"
        >
          ×11%
        </button>
        <button
          type="button"
          onClick={() => applyTaxRate(20)}
          className="py-1 text-[11px] font-mono font-medium text-blue-800 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded transition-colors"
          title="Hitung 20% (PPh Pasal 26)"
        >
          ×20%
        </button>
        <button
          type="button"
          onClick={() => applyTaxRate(2)}
          className="py-1 text-[11px] font-mono font-medium text-blue-800 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded transition-colors"
          title="Hitung 2% (PPh Pasal 23 Jasa/Sewa)"
        >
          ×2%
        </button>
      </div>

      {/* Memory & Parens Row */}
      <div className="px-3 py-1.5 grid grid-cols-6 gap-1.5 bg-white">
        {(['MC', 'MR', 'M+', 'M-'] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => handleMemory(m)}
            className="py-1.5 text-[11px] font-mono font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded transition-colors"
          >
            {m}
          </button>
        ))}
        <button
          type="button"
          onClick={() => appendToken('(')}
          className="py-1.5 text-xs font-mono font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded transition-colors"
        >
          (
        </button>
        <button
          type="button"
          onClick={() => appendToken(')')}
          className="py-1.5 text-xs font-mono font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded transition-colors"
        >
          )
        </button>
      </div>

      {/* Main Keypad */}
      <div className="p-3 pt-1 grid grid-cols-4 gap-1.5 bg-white">
        <button
          type="button"
          onClick={handleClearAll}
          className="py-2.5 text-sm font-semibold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg transition-colors"
        >
          AC
        </button>
        <button
          type="button"
          onClick={handleBackspace}
          aria-label="Hapus satu digit"
          className="py-2.5 flex items-center justify-center text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
        >
          <Delete className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => appendToken('%')}
          className="py-2.5 text-sm font-mono font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
        >
          %
        </button>
        <button
          type="button"
          onClick={() => appendToken('÷')}
          className="py-2.5 text-base font-mono font-semibold text-blue-800 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
        >
          ÷
        </button>

        {['7', '8', '9'].map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => appendToken(d)}
            className="py-2.5 text-base font-mono font-medium text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors tabular-nums"
          >
            {d}
          </button>
        ))}
        <button
          type="button"
          onClick={() => appendToken('×')}
          className="py-2.5 text-base font-mono font-semibold text-blue-800 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
        >
          ×
        </button>

        {['4', '5', '6'].map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => appendToken(d)}
            className="py-2.5 text-base font-mono font-medium text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors tabular-nums"
          >
            {d}
          </button>
        ))}
        <button
          type="button"
          onClick={() => appendToken('-')}
          className="py-2.5 text-base font-mono font-semibold text-blue-800 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
        >
          −
        </button>

        {['1', '2', '3'].map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => appendToken(d)}
            className="py-2.5 text-base font-mono font-medium text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors tabular-nums"
          >
            {d}
          </button>
        ))}
        <button
          type="button"
          onClick={() => appendToken('+')}
          className="py-2.5 text-base font-mono font-semibold text-blue-800 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
        >
          +
        </button>

        <button
          type="button"
          onClick={() => appendToken('0')}
          className="py-2.5 text-base font-mono font-medium text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors tabular-nums"
        >
          0
        </button>
        <button
          type="button"
          onClick={() => appendToken('000')}
          className="py-2.5 text-sm font-mono font-medium text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors tabular-nums"
          title="Tambah tiga nol (ribuan)"
        >
          000
        </button>
        <button
          type="button"
          onClick={() => appendToken('.')}
          className="py-2.5 text-base font-mono font-medium text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors"
        >
          .
        </button>
        <button
          type="button"
          onClick={handleCalculate}
          className="py-2.5 text-base font-mono font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
        >
          =
        </button>
      </div>
    </div>
  );
};
