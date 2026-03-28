'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Loader2, Copy, Check } from 'lucide-react';

export default function SettingsPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [project, setProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    async function loadData() {
      const { data: { session } } = await supabase.auth.getSession();
      // 세션이 없으면 로그인 페이지로 이동
      if (!session) {
        router.push('/auth');
        return;
      }
      setUser(session.user);

      // 내가 속한 웨딩 프로젝트 정보 불러오기
      const { data, error } = await supabase
        .from('wedding_projects')
        .select('*')
        .or(`partner1_id.eq.${session.user.id},partner2_id.eq.${session.user.id}`)
        .single();
      
      if (!error && data) {
        setProject(data);
      }
      setLoading(false);
    }
    loadData();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/auth');
  };

  const copyToClipboard = () => {
    if (project?.invite_code) {
      navigator.clipboard.writeText(project.invite_code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (loading) return <div className="flex justify-center items-center min-h-[50vh]"><Loader2 className="w-8 h-8 animate-spin text-rose-500" /></div>;

  const isPartnerConnected = !!project?.partner2_id;

  return (
    <div className="p-6 pb-24 space-y-6 bg-gray-50 min-h-screen fade-in">
      <header className="pt-4 pb-2">
        <h1 className="text-2xl font-bold text-gray-900">설정 ⚙️</h1>
      </header>

      <section className="bg-white rounded-2xl shadow-sm border border-gray-100 divide-y divide-gray-100 overflow-hidden">
        {/* 내 계정 정보 */}
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-10 h-10 bg-indigo-100 rounded-full flex-shrink-0 flex items-center justify-center text-indigo-500 font-bold">나</div>
            <div className="truncate max-w-[120px]">
              <p className="text-xs font-medium text-gray-500 truncate">{user?.email}</p>
            </div>
          </div>
          <button onClick={handleLogout} className="text-sm font-medium text-rose-500 hover:bg-rose-50 px-3 py-1 rounded-md transition-colors border border-rose-100 flex-shrink-0">로그아웃</button>
        </div>
        
        {/* 파트너 연동 상태 및 초대 코드 화면 */}
        <div className={`p-5 flex flex-col justify-center ${isPartnerConnected ? 'bg-rose-50' : 'bg-orange-50'}`}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-900">파트너 연동 상태</h3>
            <span className={`text-xs font-bold px-2 py-1 rounded-full ${isPartnerConnected ? 'bg-rose-200 text-rose-700' : 'bg-orange-200 text-orange-700'}`}>
              {isPartnerConnected ? '연결됨 💕' : '대기중 ⏳'}
            </span>
          </div>

          {!isPartnerConnected && project && (
            <div className="bg-white p-4 rounded-xl shadow-sm border border-orange-100 mt-2">
              <p className="text-xs text-gray-500 text-center mb-2">배우자에게 아래 초대 코드를 공유하세요!</p>
              <div 
                onClick={copyToClipboard}
                className="flex items-center justify-center gap-2 bg-gray-50 py-3 rounded-lg border border-dashed border-gray-300 cursor-pointer hover:bg-gray-100 active:bg-gray-200 transition-colors"
                title="클릭해서 복사하기"
              >
                <span className="text-2xl font-mono font-bold tracking-widest text-gray-800">
                  {project.invite_code}
                </span>
                {copied ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5 text-gray-400" />}
              </div>
              <p className="text-[10px] text-orange-400 text-center mt-2 flex justify-center items-center gap-1">
                코드를 복사하여 카카오톡 등으로 전달해주세요.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 기타 메뉴 */}
      <section className="bg-white rounded-2xl shadow-sm border border-gray-100 divide-y divide-gray-100 overflow-hidden">
        <button className="w-full p-4 flex justify-between items-center text-left hover:bg-gray-50 transition-colors">
          <span className="font-medium text-gray-700">예산 설정 (총액 변경)</span>
        </button>
        <button className="w-full p-4 flex justify-between items-center text-left hover:bg-gray-50 transition-colors">
          <span className="font-medium text-gray-700">디데이 설정 (예식일)</span>
        </button>
      </section>
    </div>
  );
}
