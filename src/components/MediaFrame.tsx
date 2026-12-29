import { useState } from 'react';
import { Server } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  priority?: boolean;
}

export function MediaFrame({
  src,
  alt,
  aspectClass = 'aspect-[16/9]',
  className = '',
  priority = false,
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-[#DCE5E0] bg-[#E8EFEA] shadow-[0_14px_34px_-22px_rgba(14,23,20,0.22)] ${aspectClass} ${className}`}
    >
      {failed ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#E7F0EB] to-[#D6E5DD] p-6 text-center">
          <Server className="h-8 w-8 text-[#057A55]" aria-hidden="true" />
          <span className="max-w-xs text-sm font-medium text-[#2F3E38]">
            {alt}
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      )}
    </div>
  );
}
