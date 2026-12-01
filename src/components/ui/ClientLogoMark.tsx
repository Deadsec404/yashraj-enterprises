import type { ClientItem } from '../../data/clients';

interface ClientLogoMarkProps {
  client: ClientItem;
  compact?: boolean;
}

export default function ClientLogoMark({ client, compact = false }: ClientLogoMarkProps) {
  return (
    <div
      className={`flex items-center gap-3 select-none ${
        compact ? 'px-5 py-3' : 'px-4 py-2'
      }`}
    >
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="36"
          height="36"
          rx="9"
          fill="#00AEEF"
          fillOpacity="0.10"
          stroke="#0A1638"
          strokeOpacity="0.14"
        />
        <text
          x="18"
          y="22.5"
          textAnchor="middle"
          fill="#0A1638"
          fontFamily="Poppins, sans-serif"
          fontSize="13"
          fontWeight="700"
          letterSpacing="-0.03em"
        >
          {client.monogram}
        </text>
      </svg>
      <div className="min-w-0">
        <p className="font-heading text-sm font-semibold text-[#0A1638] whitespace-nowrap leading-tight">
          {client.name}
        </p>
        <p className="text-xs text-slate-500 whitespace-nowrap leading-tight mt-0.5">
          {client.tagline}
        </p>
      </div>
    </div>
  );
}
