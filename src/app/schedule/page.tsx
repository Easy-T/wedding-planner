export default function SchedulePage() {
  return (
    <div className="p-6 pb-24 space-y-6">
      <header className="pt-4 pb-2 border-b border-gray-100 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">우리 일정 📅</h1>
          <p className="text-sm text-gray-500 mt-1">잊지 않게 꼼꼼히 체크하세요.</p>
        </div>
        <button className="bg-rose-500 text-white w-10 h-10 rounded-full flex items-center justify-center text-xl shadow-sm active:bg-rose-600 transition-colors">
          +
        </button>
      </header>
      
      <div className="space-y-4">
        <h2 className="font-semibold text-gray-800">5월</h2>
        <div className="bg-white border-l-4 border-rose-400 p-4 rounded-r-xl shadow-sm space-y-2 relative">
          <div className="flex justify-between items-start">
            <h3 className="font-semibold text-gray-900">웨딩홀 투어 (더채플)</h3>
            <span className="bg-rose-50 text-rose-600 text-[10px] uppercase font-bold px-2 py-0.5 rounded-full">D-12</span>
          </div>
          <p className="text-xs text-gray-500 flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            5월 12일 오후 2:00
          </p>
          <p className="text-xs text-gray-500 flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            강남구 청담동 (발렛 가능)
          </p>
        </div>

        <div className="bg-white border-l-4 border-gray-300 p-4 rounded-r-xl shadow-sm space-y-2 opacity-70">
          <div className="flex justify-between items-start">
            <h3 className="font-semibold text-gray-900">드레스 피팅 (로즈로사)</h3>
            <span className="bg-gray-100 text-gray-500 text-[10px] uppercase font-bold px-2 py-0.5 rounded-full">D-18</span>
          </div>
          <p className="text-xs text-gray-500 flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            5월 18일 오전 11:00
          </p>
        </div>
      </div>
    </div>
  );
}
