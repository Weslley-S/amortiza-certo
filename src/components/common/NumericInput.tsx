import { useEffect, useState } from 'preact/hooks';
import { formatCurrencyInput, parseCurrencyInput } from '@/lib/utils/formatters';

export interface NumericInputProps {
  id: string;
  value: number;
  min: number;
  max: number;
  integerOnly?: boolean;
  className: string;
  onValueChange: (val: number) => void;
}

export interface CurrencyInputProps {
  id: string;
  value: number;
  min: number;
  max: number;
  className: string;
  onValueChange: (val: number) => void;
}

function formatNumberForInput(val: number): string {
  return String(val).replace('.', ',');
}

export function CurrencyInput({
  id,
  value,
  min,
  max,
  className,
  onValueChange,
}: CurrencyInputProps) {
  const [text, setText] = useState<string>(() => formatCurrencyInput(value));
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    if (!isFocused) {
      setText(formatCurrencyInput(value));
    }
  }, [value, isFocused]);

  const moveCaretToEnd = (el: HTMLInputElement) => {
    if (el.selectionStart === el.selectionEnd) {
      const len = el.value.length;
      el.setSelectionRange(len, len);
    }
  };

  const handleInput = (el: HTMLInputElement) => {
    const parsed = parseCurrencyInput(el.value);
    const capped = Math.min(max, parsed);
    const formatted = formatCurrencyInput(capped);

    setText(formatted);
    el.value = formatted;
    const len = formatted.length;
    el.setSelectionRange(len, len);

    const clamped = Math.min(max, Math.max(min, capped));
    onValueChange(clamped);
  };

  const handleBlur = () => {
    setIsFocused(false);
    const parsed = parseCurrencyInput(text);
    const clamped = Math.min(max, Math.max(min, parsed));
    onValueChange(clamped);
    setText(formatCurrencyInput(clamped));
  };

  return (
    <input
      id={id}
      type="text"
      inputMode="numeric"
      value={text}
      onFocus={(e) => {
        setIsFocused(true);
        moveCaretToEnd(e.currentTarget);
      }}
      onClick={(e) => moveCaretToEnd(e.currentTarget)}
      onInput={(e) => handleInput(e.currentTarget)}
      onBlur={handleBlur}
      class={className}
    />
  );
}

export function NumericInput({
  id,
  value,
  min,
  max,
  integerOnly = false,
  className,
  onValueChange,
}: NumericInputProps) {
  const [text, setText] = useState<string>(() => formatNumberForInput(value));
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    if (!isFocused) {
      setText(formatNumberForInput(value));
    }
  }, [value, isFocused]);

  const handleInput = (raw: string) => {
    const pattern = integerOnly ? /[^\d]/g : /[^\d.,]/g;
    let sanitized = raw.replace(pattern, '');

    if (!integerOnly) {
      const firstSepIndex = sanitized.search(/[.,]/);
      if (firstSepIndex !== -1) {
        const head = sanitized.slice(0, firstSepIndex + 1);
        const tail = sanitized.slice(firstSepIndex + 1).replace(/[.,]/g, '');
        sanitized = head + tail;
      }
    }

    setText(sanitized);

    if (sanitized === '' || sanitized === ',' || sanitized === '.') {
      return;
    }

    const normalized = sanitized.replace(',', '.');
    const parsed = Number(normalized);
    if (!Number.isFinite(parsed)) {
      return;
    }

    const clamped = Math.min(max, Math.max(min, parsed));
    onValueChange(integerOnly ? Math.round(clamped) : clamped);
  };

  const handleBlur = () => {
    setIsFocused(false);
    const normalized = text.replace(',', '.');
    const parsed = Number(normalized);

    if (text.trim() === '' || !Number.isFinite(parsed)) {
      setText(formatNumberForInput(value));
      return;
    }

    const clamped = Math.min(max, Math.max(min, parsed));
    const finalVal = integerOnly ? Math.round(clamped) : clamped;
    onValueChange(finalVal);
    setText(formatNumberForInput(finalVal));
  };

  return (
    <input
      id={id}
      type="text"
      inputMode={integerOnly ? 'numeric' : 'decimal'}
      value={text}
      onFocus={() => setIsFocused(true)}
      onInput={(e) => handleInput(e.currentTarget.value)}
      onBlur={handleBlur}
      class={className}
    />
  );
}
