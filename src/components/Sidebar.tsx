import { useState } from 'react';
import { 
  Sparkles, 
  Image, 
  Video, 
  Palette, 
  Grid3X3, 
  Code, 
  Gift,
  MoreHorizontal,
  FolderOpen,
  User
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
  onLoginClick?: () => void;
  isLoggedIn?: boolean;
  onImageGenerateClick?: () => void;
  onVideoGenerateClick?: () => void;
  onAssetsClick?: () => void;
}

interface NavItem {
  icon: React.ReactNode;
  label: string;
  badge?: string;
  active?: boolean;
  onClick?: () => void;
}

export function Sidebar({ 
  onLoginClick, 
  isLoggedIn = false,
  onImageGenerateClick,
  onVideoGenerateClick,
  onAssetsClick
}: SidebarProps) {
  const [activeItem, setActiveItem] = useState('我的资产');

  const handleItemClick = (label: string, onClick?: () => void) => {
    setActiveItem(label);
    if (onClick) onClick();
  };

  const navItems: NavItem[] = [
    { icon: <FolderOpen className="w-5 h-5" />, label: '我的资产', badge: 'NEW', active: true, onClick: onAssetsClick },
    { icon: <Sparkles className="w-5 h-5" />, label: 'CandyAi O1' },
    { icon: <Image className="w-5 h-5" />, label: '图片生成', onClick: onImageGenerateClick },
    { icon: <Video className="w-5 h-5" />, label: '视频生成', badge: 'NEW', onClick: onVideoGenerateClick },
    { icon: <Palette className="w-5 h-5" />, label: '灵动画布' },
    { icon: <Grid3X3 className="w-5 h-5" />, label: '全部工具' },
    { icon: <Code className="w-5 h-5" />, label: 'API' },
  ];

  return (
    <aside className="hidden lg:flex fixed left-0 top-0 h-screen w-[72px] bg-[#0a0a0a] border-r border-white/5 flex-col items-center py-4 z-50">
      {/* Logo */}
      <div className="mb-6">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
          <Sparkles className="w-6 h-6 text-black" />
        </div>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 flex flex-col items-center gap-1">
        {navItems.map((item) => (
          <button
            key={item.label}
            onClick={() => handleItemClick(item.label, item.onClick)}
            className={cn(
              "relative w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-200 group",
              activeItem === item.label 
                ? "bg-green-500/10 text-green-400" 
                : "text-gray-400 hover:text-white hover:bg-white/5"
            )}
          >
            {item.icon}
            
            {/* Badge */}
            {item.badge && (
              <span className="absolute -top-0.5 -right-0.5 px-1.5 py-0.5 text-[9px] font-medium bg-green-500 text-black rounded-full">
                {item.badge}
              </span>
            )}
            
            {/* Tooltip */}
            <span className="absolute left-full ml-2 px-2 py-1 text-xs bg-gray-800 text-white rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">
              {item.label}
            </span>
          </button>
        ))}
      </nav>

      {/* Bottom Section */}
      <div className="flex flex-col items-center gap-2">
        {isLoggedIn ? (
          <>
            {/* User Avatar */}
            <button className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-sm font-medium">
              U
            </button>
            
            {/* Member Gift */}
            <button className="w-12 h-12 rounded-xl flex flex-col items-center justify-center gap-0.5 bg-green-500/10 text-green-400 hover:bg-green-500/20 transition-colors">
              <Gift className="w-4 h-4" />
              <span className="text-[9px] font-medium">120</span>
            </button>
            
            {/* More */}
            <button className="w-10 h-10 rounded-xl flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-colors">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </>
        ) : (
          <>
            {/* Login Button */}
            <button
              onClick={onLoginClick}
              className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-black hover:bg-green-400 transition-colors"
            >
              <User className="w-5 h-5" />
            </button>
            
            {/* More */}
            <button className="w-10 h-10 rounded-xl flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-colors">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </>
        )}
      </div>
    </aside>
  );
}
