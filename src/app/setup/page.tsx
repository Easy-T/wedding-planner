'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { HeartHandshake, Loader2, KeyRound } from 'lucide-react';
import { generateInviteCode } from '@/lib/utils';

export default function SetupPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [inviteCode, setInviteCode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) router.push('/auth');
      else setUser(session.user);
    });
  }, [router]);

  const createNewProject = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const newCode = generateInviteCode();
      const { error } = await supabase.from('wedding_projects').insert([
        { partner1_id: user.id, invite_code: newCode }
      ]);
      if (error) throw error;
      router.push('/');
    } catch (err: any) {
      setErrorMsg(err.message || '프로젝트 생성에 실패했습니다. (DB를 확인해주세요)');
    } finally {
      setLoading(false);
    }
  };

  const joinWithCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !inviteCode) return;
    setLoading(true);
    setErrorMsg('');
    try {
      // 1. 해당 코드의 프로젝트 검색
      const { data: project, error: findErr } = await supabase
        .from('wedding_projects')
        .select('*')
        .eq('invite_code', inviteCode.toUpperCase())
        .single();
        
      if (findErr || !project) throw new Error('유효하지 않은 초대 코드입니다.');
      if (project.partner2_id) throw new Error('이미 두 명의 파트너가 연결된 프로젝트입니다.');

      // 2. 파트너2로 등록 (Supabase update)
      const { error: updateErr } = await supabase
        .from('wedding_projects')
        .update({ partner2_id: user.id })
        .eq('id', project.id);
        
      if (updateErr) throw updateErr;

      router.push('/');
    } catch (err: any) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!user) return <div className="min-h-screen bg-rose-50" />;

  return (
    <div className="flex flex-col min-h-screen bg-rose-50 p-6 pt-12 fade-in">
      <div className="max-w-md w-full mx-auto space-y-6">
        <h1 className="text-2xl font-bold text-gray-900 text-center">환영합니다!</h1>
        <p className="text-sm text-gray-500 text-center">웨딩 대시보드를 시작하기 위해 옵션을 선택하세요.</p>

        {/* 옵션 1: 새로 만들기 */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-rose-100">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center text-rose-500">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-bold text-gray-900">새 프로젝트 시작</h2>
              <p className="text-xs text-gray-500">초대 코드를 만들어 배우자에게 공유하세요</p>
            </div>
          </div>
          <button 
            onClick={createNewProject}
            disabled={loading}
            className="w-full bg-rose-500 text-white py-3 rounded-full font-medium shadow-sm active:bg-rose-600 transition-colors flex justify-center"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : '내 대시보드 만들기'}
          </button>
        </div>

        <div className="text-center text-xs text-gray-400 font-medium my-4">또는</div>

        {/* 옵션 2: 초대 코드 입력 */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-500">
              <KeyRound className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-bold text-gray-900">파트너의 대시보드 참여</h2>
              <p className="text-xs text-gray-500">배우자가 보낸 6자리 코드를 입력하세요</p>
            </div>
          </div>
          <form onSubmit={joinWithCode} className="space-y-3">
            <input 
              type="text" 
              required
              placeholder="예: A1B2C3"
              value={inviteCode}
              onChange={(e) => setInviteCode(e.target.value.toUpperCase())}
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-transparent focus:border-gray-300 focus:bg-white text-center font-bold tracking-widest outline-none transition-colors"
              maxLength={6}
            />
            {errorMsg && <p className="text-xs text-rose-500 text-center font-medium">{errorMsg}</p>}
            <button 
              type="submit" 
              disabled={loading || inviteCode.length < 6}
              className="w-full bg-gray-800 text-white py-3 rounded-full font-medium shadow-sm active:bg-gray-900 transition-colors disabled:opacity-50 disabled:active:bg-gray-800 flex justify-center"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : '연결하기'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
