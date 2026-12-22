import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import type { Photo } from '../media';
import { cn } from '../utils/cn';

export function EditorialImage({ photo, className, imageClassName, eager = false, children }: {
  photo: Photo; className?: string; imageClassName?: string; eager?: boolean; children?: React.ReactNode;
}) {
  const [failed, setFailed] = useState(false);
  return <div className={cn('relative overflow-hidden bg-[#173750]', className)}>
    {!failed ? <img src={photo.url} alt={photo.alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async" onError={() => setFailed(true)} className={cn('h-full w-full object-cover transition duration-700', imageClassName)}/> : <div className="flex h-full min-h-40 flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_30%_20%,#285878,#0d263d)] p-6 text-center text-xs text-[#b9c9d8]"><ImageOff className="h-6 w-6 text-[#ffb17d]"/><span>{photo.caption}</span></div>}
    {children}
  </div>;
}
