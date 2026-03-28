'use client';

import { useEffect } from 'react';
import { AlertCircle } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // 백그라운드 에러 트래킹용 로깅
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-6 text-center space-y-4 fade-in">
      <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center text-rose-500">
        <AlertCircle className="w-8 h-8" />
      </div>
      <div>
        <h2 className="text-lg font-bold text-gray-900">문제가 발생했어요</h2>
        <p className="text-sm text-gray-500 mt-1">데이터를 불러오는 중 오류가 발생했습니다.<br/>오프라인 상태이거나 서버 이슈일 수 있습니다.</p>
      </div>
      <button
        onClick={() => reset()}
        className="mt-4 px-6 py-2.5 bg-rose-500 text-white rounded-full text-sm font-medium shadow-sm hover:bg-rose-600 transition-colors"
      >
        다시 시도하기
      </button>
    </div>
  );
}
