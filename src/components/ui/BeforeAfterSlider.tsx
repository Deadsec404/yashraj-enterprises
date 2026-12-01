import { useState, useRef } from 'react';
import { MoveHorizontal } from 'lucide-react';
import SmartImage from './SmartImage';

interface BeforeAfterSliderProps {
  imageSrc: string;
  imageAlt: string;
  beforeLabel: string;
  afterLabel: string;
  beforeFilterClass: string;
  caption?: string;
}

export default function BeforeAfterSlider({
  imageSrc,
  imageAlt,
  beforeLabel,
  afterLabel,
  beforeFilterClass,
  caption,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDragging = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, raw)));
  };

  return (
    <div>
      <div
        ref={containerRef}
        onPointerDown={(e) => {
          isDragging.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (isDragging.current) {
            updateFromClientX(e.clientX);
          }
        }}
        onPointerUp={() => {
          isDragging.current = false;
        }}
        className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#0A1638] select-none touch-none cursor-ew-resize border border-slate-200"
      >
        {/* After (Full illuminated / installed signage) */}
        <SmartImage
          src={imageSrc}
          alt={`${imageAlt} — ${afterLabel}`}
          width={1280}
          height={800}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Before (Clipped overlay showing unlit/pre-installation state) */}
        <div
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          className="absolute inset-0"
        >
          <SmartImage
            src={imageSrc}
            alt={`${imageAlt} — ${beforeLabel}`}
            width={1280}
            height={800}
            className={`w-full h-full object-cover ${beforeFilterClass}`}
          />
        </div>

        {/* Clean corner scrim labels */}
        <div className="pointer-events-none absolute top-4 left-4 bg-[#0A1638]/85 text-white text-xs font-medium px-3 py-1.5 rounded-lg backdrop-blur-sm">
          {beforeLabel}
        </div>
        <div className="pointer-events-none absolute top-4 right-4 bg-[#FF7A00] text-[#0A1638] text-xs font-semibold px-3 py-1.5 rounded-lg shadow-sm">
          {afterLabel}
        </div>

        {/* Divider line & drag handle */}
        <div
          style={{ left: `${position}%` }}
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.5)]"
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white text-[#0A1638] shadow-lg flex items-center justify-center border border-slate-200">
            <MoveHorizontal className="w-5 h-5" aria-hidden="true" />
          </div>
        </div>

        {/* Accessible keyboard range input */}
        <input
          type="range"
          min={4}
          max={96}
          value={Math.round(position)}
          aria-label={`Compare ${beforeLabel} and ${afterLabel}`}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="sr-only"
        />
      </div>
      {caption && (
        <p className="mt-3 text-xs sm:text-sm text-slate-500">{caption}</p>
      )}
    </div>
  );
}
