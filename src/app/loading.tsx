import { Loader2 } from 'lucide-react';

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
      <Loader2 className="w-8 h-8 text-rose-400 animate-spin" />
      <p className="text-sm font-medium text-gray-400 animate-pulse">불러오는 중...</p>
    </div>
  );
}
