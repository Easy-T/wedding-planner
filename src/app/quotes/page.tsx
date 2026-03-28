export default function QuotesPage() {
  return (
    <div className="p-6 pb-24 space-y-6">
      <header className="pt-4 pb-2 border-b border-gray-100">
        <h1 className="text-2xl font-bold text-gray-900">견적 비교 💰</h1>
        <p className="text-sm text-gray-500 mt-1">스드메 및 웨딩홀 견적을 기록하세요.</p>
      </header>

      <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-300">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
        </div>
        <div>
          <h3 className="font-semibold text-gray-800">아직 등록된 견적이 없습니다</h3>
          <p className="text-xs text-gray-500 mt-1">첫 번째 견적을 기록하고 비교해보세요.</p>
        </div>
        <button className="mt-4 bg-rose-500 text-white px-5 py-2.5 rounded-full text-sm font-medium shadow-sm active:bg-rose-600 transition-colors">
          견적 추가하기
        </button>
      </div>
    </div>
  );
}
