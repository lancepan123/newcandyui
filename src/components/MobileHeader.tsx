import { Sparkles, User } from 'lucide-react';

interface MobileHeaderProps {
  onLoginClick?: () => void;
  isLoggedIn?: boolean;
}

export function MobileHeader({ onLoginClick, isLoggedIn = false }: MobileHeaderProps) {
  return (
    <header className="lg:hidden flex items-center justify-between px-4 py-3 bg-black">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
          <Sparkles className="w-5 h-5 text-black" />
        </div>
        <span className="text-white font-bold text-lg">CandyAi</span>
      </div>
      
      {/* Member Points or Login */}
      {isLoggedIn ? (
        <div className="flex items-center gap-2 px-3 py-1.5 bg-[#1a1a1a] rounded-full">
          <span className="text-green-400 text-sm font-medium">120</span>
          <span className="text-gray-400 text-xs">会员有礼</span>
        </div>
      ) : (
        <button
          onClick={onLoginClick}
          className="flex items-center gap-2 px-3 py-1.5 bg-green-500 rounded-full"
        >
          <User className="w-4 h-4 text-black" />
          <span className="text-black text-sm font-medium">登录</span>
        </button>
      )}
    </header>
  );
}
