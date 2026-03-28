export default function SettingsPage() {
  return (
    <div className="p-6 pb-24 space-y-6 bg-gray-50 min-h-screen">
      <header className="pt-4 pb-2">
        <h1 className="text-2xl font-bold text-gray-900">설정 ⚙️</h1>
      </header>

      <section className="bg-white rounded-2xl shadow-sm border border-gray-100 divide-y divide-gray-100 overflow-hidden">
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-500 font-bold">지훈</div>
            <div>
              <h3 className="font-semibold text-gray-900">지훈</h3>
              <p className="text-xs text-gray-400">me@example.com</p>
            </div>
          </div>
          <button className="text-sm font-medium text-rose-500">로그아웃</button>
        </div>
        
        <div className="p-4 flex items-center justify-between bg-rose-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-rose-200 rounded-full flex items-center justify-center text-rose-600 font-bold">수아</div>
            <div>
              <h3 className="font-semibold text-gray-900">수아 (파트너)</h3>
              <p className="text-xs text-gray-500">연결됨</p>
            </div>
          </div>
          <button className="text-xs px-3 py-1 bg-white border border-rose-200 text-rose-500 rounded-full font-medium">관리</button>
        </div>
      </section>

      <section className="bg-white rounded-2xl shadow-sm border border-gray-100 divide-y divide-gray-100 overflow-hidden">
        <button className="w-full p-4 flex justify-between items-center text-left hover:bg-gray-50 transition-colors">
          <span className="font-medium text-gray-700">예산 설정 (총액 변경)</span>
          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        </button>
        <button className="w-full p-4 flex justify-between items-center text-left hover:bg-gray-50 transition-colors">
          <span className="font-medium text-gray-700">디데이 설정 (예식일)</span>
          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        </button>
        <button className="w-full p-4 flex justify-between items-center text-left hover:bg-gray-50 transition-colors">
          <span className="font-medium text-gray-700">알림 설정</span>
          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        </button>
      </section>
    </div>
  );
}
