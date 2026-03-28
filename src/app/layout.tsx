import type { Metadata } from 'next';
import './globals.css';
import BottomNav from '@/components/BottomNav';

export const metadata: Metadata = {
  title: 'Our Wedding Planner',
  description: '프라이빗 웨딩 예산 및 일정 대시보드',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="bg-gray-50 text-gray-900 font-sans antialiased">
        {/* 모바일 뷰어 형태의 레이아웃 제어 */}
        <div className="mx-auto flex flex-col min-h-screen max-w-md bg-white shadow-lg relative overflow-x-hidden">
          <main className="flex-1 pb-20">
            {children}
          </main>
          <BottomNav />
        </div>
      </body>
    </html>
  );
}
