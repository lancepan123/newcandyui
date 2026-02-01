import { ArrowRight, Image, Video, Palette, User, Music, Wand2, Brush } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FeatureCardsProps {
  onImageGenerateClick?: () => void;
  onVideoGenerateClick?: () => void;
  onDigitalHumanClick?: () => void;
}

interface Feature {
  icon: React.ReactNode;
  label: string;
  hasArrow?: boolean;
  onClick?: () => void;
}

const mobileMainFeatures = [
  { icon: <span className="text-2xl font-bold">O1</span>, label: 'CandyAi O1' },
  { icon: <Image className="w-6 h-6" />, label: '图片生成' },
  { icon: <Video className="w-6 h-6" />, label: '视频生成' },
];

const mobileSubFeatures = [
  { icon: <Music className="w-5 h-5" />, label: '音效生成' },
  { icon: <Wand2 className="w-5 h-5" />, label: '创意特效' },
  { icon: <Brush className="w-5 h-5" />, label: '风格转绘' },
];

export function FeatureCards({ onImageGenerateClick, onVideoGenerateClick, onDigitalHumanClick }: FeatureCardsProps) {
  const desktopFeatures: Feature[] = [
    { icon: <Image className="w-5 h-5" />, label: '图片生成', hasArrow: true, onClick: onImageGenerateClick },
    { icon: <Video className="w-5 h-5" />, label: '视频生成', hasArrow: true, onClick: onVideoGenerateClick },
    { icon: <Palette className="w-5 h-5" />, label: '灵动画布', hasArrow: true },
    { icon: <User className="w-5 h-5" />, label: '数字人 2.0', hasArrow: true, onClick: onDigitalHumanClick },
  ];

  return (
    <>
      {/* Desktop Layout */}
      <div className="hidden lg:flex gap-3 h-[120px]">
        {/* Main Feature Card */}
        <div className="flex-1 bg-gradient-to-r from-green-500/20 to-green-600/10 border border-green-500/30 rounded-xl p-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {/* O1 Logo */}
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-lg shadow-green-500/30">
              <span className="text-black font-bold text-2xl">O1</span>
            </div>
            <span className="text-white font-semibold text-xl whitespace-nowrap">CandyAi O1 多模态创作工具</span>
          </div>
          <button className="px-6 py-3 bg-green-500 hover:bg-green-400 text-black font-semibold rounded-lg transition-colors text-base whitespace-nowrap shadow-lg shadow-green-500/20">
            立即体验
          </button>
        </div>

        {/* Feature Cards - Frosted Glass Effect */}
        {desktopFeatures.map((feature, index) => (
          <button
            key={index}
            onClick={feature.onClick}
            className={cn(
              "w-[160px] h-full backdrop-blur-md bg-white/5 hover:bg-white/10 border border-white/10",
              "rounded-xl p-5 flex items-center justify-between transition-all duration-200 group"
            )}
          >
            <div className="flex items-center gap-3">
              <span className="text-green-400">{feature.icon}</span>
              <span className="text-white text-base font-medium">{feature.label}</span>
            </div>
            {feature.hasArrow && (
              <ArrowRight className="w-5 h-5 text-gray-500 group-hover:text-white transition-colors" />
            )}
          </button>
        ))}
      </div>

      {/* Mobile Layout */}
      <div className="lg:hidden space-y-4 px-4 w-full">
        {/* Main Features - Green Cards */}
        <div className="grid grid-cols-3 gap-3 w-full">
          {mobileMainFeatures.map((feature, index) => (
            <button
              key={index}
              onClick={
                feature.label === '图片生成' ? onImageGenerateClick : 
                feature.label === '视频生成' ? onVideoGenerateClick : undefined
              }
              className="bg-green-500 rounded-xl p-3 flex flex-col items-center gap-2 active:scale-95 transition-transform min-w-0"
            >
              <span className="text-black">{feature.icon}</span>
              <span className="text-black text-xs font-medium truncate w-full text-center">{feature.label}</span>
            </button>
          ))}
        </div>

        {/* Sub Features */}
        <div className="grid grid-cols-3 gap-3 w-full">
          {mobileSubFeatures.map((feature, index) => (
            <button
              key={index}
              className="flex flex-col items-center gap-2 py-3"
            >
              <span className="text-gray-400">{feature.icon}</span>
              <span className="text-gray-400 text-xs">{feature.label}</span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
