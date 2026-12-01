import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  variant?: 'dark' | 'light';
}

export default function Breadcrumbs({ items, variant = 'dark' }: BreadcrumbsProps) {
  const baseText = variant === 'dark' ? 'text-slate-300' : 'text-slate-500';
  const activeText = variant === 'dark' ? 'text-white' : 'text-[#0A1638]';
  const hoverText = variant === 'dark' ? 'hover:text-[#38C8FF]' : 'hover:text-[#0070C9]';

  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className={`flex flex-wrap items-center gap-1.5 text-sm ${baseText}`}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="inline-flex items-center gap-1.5">
              {index > 0 && (
                <ChevronRight
                  className="w-3.5 h-3.5 opacity-60 shrink-0"
                  aria-hidden="true"
                />
              )}
              {isLast || !item.to ? (
                <span className={`font-medium ${activeText}`} aria-current="page">
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.to}
                  className={`transition-colors ${hoverText}`}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
