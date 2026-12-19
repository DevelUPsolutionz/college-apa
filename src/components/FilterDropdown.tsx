import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface FilterDropdownOption {
  value: string;
  label: string;
  sublabel?: string;
}

interface FilterDropdownProps {
  value: string;
  options: FilterDropdownOption[];
  onChange: (value: string) => void;
  icon?: LucideIcon;
  placeholder?: string;
  ariaLabel?: string;
  className?: string;
}

export function FilterDropdown({
  value,
  options,
  onChange,
  icon: Icon,
  placeholder = 'Select option',
  ariaLabel,
  className = '',
}: FilterDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonId = useId();
  const listId = useId();

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <button
        id={buttonId}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listId}
        aria-label={ariaLabel}
        onClick={() => setIsOpen((prev) => !prev)}
        className={`group flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-sm font-semibold transition-all duration-200 focus:outline-none ${
          isOpen
            ? 'border-[#2563EB] bg-white text-[#0F2239] ring-4 ring-blue-500/10 shadow-sm'
            : 'border-slate-200 bg-slate-50/90 text-slate-800 hover:border-blue-300 hover:bg-white hover:shadow-xs'
        }`}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          {Icon && (
            <Icon
              className={`h-4 w-4 shrink-0 transition-colors ${
                isOpen
                  ? 'text-[#2563EB]'
                  : 'text-slate-400 group-hover:text-[#2563EB]'
              }`}
            />
          )}
          <span className="truncate">
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </span>

        <ChevronDown
          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
            isOpen
              ? 'rotate-180 text-[#2563EB]'
              : 'text-slate-400 group-hover:text-[#0F2239]'
          }`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.ul
            id={listId}
            role="listbox"
            aria-labelledby={buttonId}
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="absolute left-0 right-0 z-50 mt-2 max-h-64 overflow-y-auto rounded-2xl border border-slate-200/90 bg-white p-1.5 shadow-xl shadow-slate-900/12 ring-1 ring-slate-900/5 focus:outline-none"
          >
            {options.map((option) => {
              const isSelected = option.value === value;

              return (
                <li key={option.value} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(option.value);
                      setIsOpen(false);
                    }}
                    className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-sm transition-all duration-150 ${
                      isSelected
                        ? 'bg-blue-50 font-bold text-[#1D4ED8]'
                        : 'font-medium text-slate-700 hover:bg-slate-100/90 hover:text-[#0F2239]'
                    }`}
                  >
                    <span className="min-w-0 truncate">
                      {option.label}
                      {option.sublabel && (
                        <span className="ml-1.5 text-xs font-medium text-slate-400">
                          {option.sublabel}
                        </span>
                      )}
                    </span>

                    {isSelected && (
                      <Check className="h-4 w-4 shrink-0 text-[#2563EB]" />
                    )}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
