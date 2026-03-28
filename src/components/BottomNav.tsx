'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Calculator, CalendarHeart, Settings } from 'lucide-react';

export default function BottomNav() {
  const pathname = usePathname();

  const navItems = [
    { name: '홈', path: '/', icon: Home },
    { name: '견적비교', path: '/quotes', icon: Calculator },
    { name: '일정', path: '/schedule', icon: CalendarHeart },
    { name: '설정', path: '/settings', icon: Settings },
  ];

  return (
    <nav className="fixed bottom-0 w-full max-w-md bg-white border-t border-gray-200 safe-area-pb z-50">
      <div className="flex justify-between items-center h-16">
        {navItems.map((item) => {
          const isActive = pathname === item.path;
          const Icon = item.icon;
          
          return (
            <Link 
              key={item.path}
              href={item.path} 
              /* 터치 타겟 사이즈 이슈 해결: 좁은 패스 영역이 아닌, 버튼 1칸을 꽉 채우도록 flex-1, w-full, h-full 적용 */
              className="flex-1 flex flex-col items-center justify-center w-full h-full gap-1 transition-colors group"
            >
              <Icon 
                className={`w-6 h-6 transition-all ${isActive ? 'text-rose-500 scale-110' : 'text-gray-400 group-hover:text-rose-400'}`} 
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span className={`text-[10px] font-semibold ${isActive ? 'text-rose-500' : 'text-gray-400'}`}>
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
