'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Heart, Loader2 } from 'lucide-react';

export default function AuthPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        // 로그인 성공 시 셋업 페이지(초대코드 확인)로 이동
        router.push('/setup');
      } else {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        alert('가입이 완료되었습니다. 로그인해 주세요.');
        setIsLogin(true);
      }
    } catch (error: any) {
      setErrorMsg(error.message || '오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-rose-50 p-6 justify-center fade-in">
      <div className="max-w-md w-full mx-auto bg-white p-8 rounded-3xl shadow-sm border border-rose-100">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center text-rose-500">
            <Heart className="w-8 h-8 fill-rose-500" />
          </div>
        </div>
        <h1 className="text-2xl font-bold text-center text-gray-900 mb-2">우리들의 웨딩 플래너</h1>
        <p className="text-sm text-center text-gray-500 mb-8">
          {isLogin ? '로그인하여 준비를 이어가세요!' : '가입하고 파트너와 연결하세요!'}
        </p>

        <form onSubmit={handleAuth} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">이메일</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-transparent focus:border-rose-300 focus:bg-white focus:outline-none transition-colors text-sm"
              placeholder="couple@example.com"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">비밀번호</label>
            <input 
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-transparent focus:border-rose-300 focus:bg-white focus:outline-none transition-colors text-sm"
              placeholder="••••••••"
            />
          </div>

          {errorMsg && <p className="text-xs text-rose-500 text-center font-medium">{errorMsg}</p>}

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-rose-500 hover:bg-rose-600 active:bg-rose-700 text-white py-3.5 rounded-full font-medium shadow-sm transition-colors flex justify-center items-center"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (isLogin ? '로그인' : '회원가입')}
          </button>
        </form>

        <div className="mt-8 text-center">
          <button 
            type="button"
            onClick={() => { setIsLogin(!isLogin); setErrorMsg(''); }}
            className="text-xs text-gray-500 hover:text-rose-500 font-medium"
          >
            {isLogin ? '처음이신가요? 새로 가입하기' : '이미 계정이 있다면? 로그인하기'}
          </button>
        </div>
      </div>
    </div>
  );
}
