export default function Home() {
  // 모의 데이터
  const dDay = 120;
  const totalBudget = 50000000;
  const currentSpent = 23500000;
  const budgetPercentage = Math.round((currentSpent / totalBudget) * 100);

  return (
    <div className="p-6 pb-24 space-y-8 fade-in">
      {/* 헤더 바 */}
      <header className="flex justify-between items-center pt-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">우리들의 웨딩 🎉</h1>
          <p className="text-sm text-gray-500 mt-1">지상 & 소현의 결혼 준비</p>
        </div>
        <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center text-rose-500 font-bold shadow-sm">
          D-{dDay}
        </div>
      </header>

      {/* 예산 프로그레스 */}
      <section className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-end mb-3">
          <h2 className="font-semibold text-gray-800">예산 현황</h2>
          <span className="text-xs font-medium text-rose-500">{budgetPercentage}% 사용됨</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-3 mb-2">
          <div 
            className="bg-rose-400 h-3 rounded-full transition-all duration-1000 ease-out" 
            style={{ width: `${budgetPercentage}%` }}
          ></div>
        </div>
        <div className="flex justify-between text-xs text-gray-500">
          <span>{currentSpent.toLocaleString()}원 지출</span>
          <span>목표: {totalBudget.toLocaleString()}원</span>
        </div>
      </section>

      {/* 다가오는 일정 */}
      <section className="space-y-4">
        <h2 className="font-semibold text-gray-800 flex items-center justify-between">
          다가오는 일정
          <span className="text-xs text-rose-500 cursor-pointer">더보기</span>
        </h2>
        
        <div className="space-y-3">
          <div className="flex bg-white p-4 rounded-xl shadow-sm border border-gray-100 items-center gap-4">
            <div className="flex flex-col items-center justify-center bg-rose-50 rounded-lg w-12 h-12 text-rose-600">
              <span className="text-[10px] uppercase font-bold">May</span>
              <span className="text-lg font-bold leading-none">12</span>
            </div>
            <div>
              <h3 className="font-medium text-sm text-gray-900">웨딩홀 투어 (더채플)</h3>
              <p className="text-xs text-gray-500 mt-1">오후 2:00 • 강남구</p>
            </div>
          </div>
          
          <div className="flex bg-white p-4 rounded-xl shadow-sm border border-gray-100 items-center gap-4">
            <div className="flex flex-col items-center justify-center bg-gray-50 rounded-lg w-12 h-12 text-gray-600">
              <span className="text-[10px] uppercase font-bold">May</span>
              <span className="text-lg font-bold leading-none">18</span>
            </div>
            <div>
              <h3 className="font-medium text-sm text-gray-900">드레스 피팅 (로즈로사)</h3>
              <p className="text-xs text-gray-500 mt-1">오전 11:00 • 청담동</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* 퀵 액션 */}
      <section className="grid grid-cols-2 gap-3 pt-2">
        <button className="bg-rose-50 text-rose-600 p-4 rounded-xl font-medium text-sm border border-rose-100 active:bg-rose-100 transition-colors">
          + 새 견적 추가
        </button>
        <button className="bg-gray-50 text-gray-700 p-4 rounded-xl font-medium text-sm border border-gray-200 active:bg-gray-100 transition-colors">
          + 일정 등록
        </button>
      </section>
    </div>
  );
}
