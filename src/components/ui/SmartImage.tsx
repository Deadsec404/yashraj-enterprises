import { useState } from 'react';
import { Layers } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  fallbackTitle?: string;
}

export default function SmartImage({
  src,
  alt,
  width = 1200,
  height = 800,
  className = '',
  priority = false,
  fallbackTitle,
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0A1638] via-[#132861] to-[#0A1638] text-white p-6 text-center ${className}`}
      >
        <Layers className="w-8 h-8 text-[#00AEEF] mb-3" aria-hidden="true" />
        <p className="font-heading text-sm font-semibold tracking-tight">
          {fallbackTitle || 'Yashraj Enterprises Signage'}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
