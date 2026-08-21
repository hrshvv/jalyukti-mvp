import React from 'react';
import { Loader2 } from 'lucide-react';

export default function LoadingSpinner({ message = "Loading hydrogeological datasets..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-emerald-600 gap-3">
      <Loader2 size={32} className="animate-spin text-emerald-600" />
      <span className="text-xs sm:text-sm font-semibold text-slate-600">
        {message}
      </span>
    </div>
  );
}
