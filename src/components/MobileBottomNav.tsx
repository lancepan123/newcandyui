import { MessageCircle, FolderOpen, User } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MobileBottomNavProps {
  activeTab?: 'home' | 'assets' | 'profile';
  onHomeClick?: () => void;
  onAssetsClick?: () => void;
  onProfileClick?: () => void;
}

const navItems = [
  { key: 'home', icon: MessageCircle, label: '创意圈' },
  { key: 'assets', icon: FolderOpen, label: '资产' },
  { key: 'profile', icon: User, label: '我的' },
] as const;

export function MobileBottomNav({ 
  activeTab = 'home', 
  onHomeClick, 
  onAssetsClick, 
  onProfileClick 
}: MobileBottomNavProps) {
  const handleClick = (key: string) => {
    if (key === 'home' && onHomeClick) onHomeClick();
    if (key === 'assets' && onAssetsClick) onAssetsClick();
    if (key === 'profile' && onProfileClick) onProfileClick();
  };

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-[#0a0a0a] border-t border-white/5 z-50">
      <div className="flex items-center justify-around py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.key;
          return (
            <button
              key={item.key}
              onClick={() => handleClick(item.key)}
              className={cn(
                "flex flex-col items-center gap-1 py-1 px-6 transition-colors",
                isActive ? "text-green-400" : "text-gray-500"
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs">{item.label}</span>
            </button>
          );
        })}
      </div>
      
      {/* Safe Area Padding for iPhone */}
      <div className="h-safe-area-inset-bottom" />
    </nav>
  );
}
