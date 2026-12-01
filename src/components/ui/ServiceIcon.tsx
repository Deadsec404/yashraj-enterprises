import {
  Lightbulb,
  Layers,
  Printer,
  Maximize2,
  Store,
  Gift,
} from 'lucide-react';
import type { ServiceItem } from '../../data/services';

interface ServiceIconProps {
  name: ServiceItem['iconName'];
  className?: string;
}

/**
 * Returns subtle icon & background accent classes drawn from the
 * YashRaj Enterprises multi-color print spectrum logo.
 */
export function getServiceAccent(name: ServiceItem['iconName']): {
  iconText: string;
  chipBg: string;
} {
  switch (name) {
    case 'Lightbulb':
      return { iconText: 'text-[#0077D6]', chipBg: 'bg-[#00AEEF]/12' };
    case 'Layers':
      return { iconText: 'text-[#2B26B8]', chipBg: 'bg-[#2B26B8]/10' };
    case 'Printer':
      return { iconText: 'text-[#C8007B]', chipBg: 'bg-[#C8007B]/10' };
    case 'Maximize2':
      return { iconText: 'text-[#E65C00]', chipBg: 'bg-[#FF6B00]/12' };
    case 'Store':
      return { iconText: 'text-[#3F9400]', chipBg: 'bg-[#5EC700]/12' };
    case 'Gift':
      return { iconText: 'text-[#C27800]', chipBg: 'bg-[#FFB800]/16' };
  }
}

export default function ServiceIcon({ name, className = 'w-5 h-5' }: ServiceIconProps) {
  switch (name) {
    case 'Lightbulb':
      return <Lightbulb className={className} aria-hidden="true" />;
    case 'Layers':
      return <Layers className={className} aria-hidden="true" />;
    case 'Printer':
      return <Printer className={className} aria-hidden="true" />;
    case 'Maximize2':
      return <Maximize2 className={className} aria-hidden="true" />;
    case 'Store':
      return <Store className={className} aria-hidden="true" />;
    case 'Gift':
      return <Gift className={className} aria-hidden="true" />;
  }
}
