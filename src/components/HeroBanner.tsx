import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface Banner {
  id: number;
  title: string;
  subtitle: string;
  image: string;
  gradient: string;
  glowColor: string;
}

const banners: Banner[] = [
  {
    id: 1,
    title: '灵魂Rapper',
    subtitle: '登上你的Rap Star主场',
    image: '/images/asset_1.jpg',
    gradient: 'from-purple-600/90 via-pink-600/70 to-transparent',
    glowColor: 'shadow-purple-500/30',
  },
  {
    id: 2,
    title: 'CandyAi 2.6 动作控制',
    subtitle: '动作表情 轻松模仿',
    image: '/images/asset_2.jpg',
    gradient: 'from-orange-600/90 via-red-600/70 to-transparent',
    glowColor: 'shadow-orange-500/30',
  },
];

export function HeroBanner() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* Desktop Layout */}
      <div className="hidden lg:flex gap-5 h-[220px]">
        {banners.map((banner, index) => (
          <div
            key={banner.id}
            className={cn(
              "relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-700 ease-out",
              "border border-white/10",
              index === currentIndex ? "flex-[2]" : "flex-1",
              banner.glowColor
            )}
            onClick={() => setCurrentIndex(index)}
          >
            {/* Animated Glow Background */}
            <div className={cn(
              "absolute inset-0 opacity-60 blur-2xl transition-opacity duration-700",
              index === currentIndex ? "opacity-60" : "opacity-20"
            )}>
              <div className={cn("absolute inset-0 bg-gradient-to-r", banner.gradient)} />
            </div>
            
            {/* Background Image */}
            <img
              src={banner.image}
              alt={banner.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
            
            {/* Gradient Overlay with Animation */}
            <div className={cn(
              "absolute inset-0 bg-gradient-to-r transition-all duration-700",
              banner.gradient
            )} />
            
            {/* Shine Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-shine" />
            
            {/* Content */}
            <div className="absolute inset-0 p-8 flex flex-col justify-center">
              <h2 className={cn(
                "text-3xl font-bold text-white mb-3 transition-all duration-500",
                "drop-shadow-[0_0_20px_rgba(0,0,0,0.5)]",
                index === currentIndex ? "translate-y-0 opacity-100" : "translate-y-2 opacity-80"
              )}>
                {banner.title}
              </h2>
              <p className={cn(
                "text-white/90 text-base transition-all duration-500 delay-100",
                "drop-shadow-lg",
                index === currentIndex ? "translate-y-0 opacity-100" : "translate-y-2 opacity-60"
              )}>
                {banner.subtitle}
              </p>
            </div>
            
            {/* Progress Indicator */}
            <div className="absolute bottom-5 left-8 flex gap-2">
              {banners.map((_, i) => (
                <div
                  key={i}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-500",
                    i === currentIndex 
                      ? "w-8 bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)]" 
                      : "w-1.5 bg-white/30 hover:bg-white/50"
                  )}
                />
              ))}
            </div>
            
            {/* Corner Accent */}
            <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-white/50 animate-pulse" />
          </div>
        ))}
      </div>

      {/* Mobile Layout - Full Width Carousel */}
      <div className="lg:hidden relative w-full aspect-[16/10] overflow-hidden px-4 rounded-2xl">
        {banners.map((banner, index) => (
          <div
            key={banner.id}
            className={cn(
              "absolute inset-0 transition-all duration-700",
              index === currentIndex ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full"
            )}
          >
            {/* Background Image */}
            <img
              src={banner.image}
              alt={banner.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
            
            {/* Gradient Overlay */}
            <div className={cn(
              "absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
            )} />
            
            {/* Glow Effect */}
            <div className={cn(
              "absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t opacity-50",
              banner.gradient
            )} />
            
            {/* Content */}
            <div className="absolute bottom-10 left-5 right-5">
              <h2 className="text-2xl font-bold text-white mb-2 drop-shadow-[0_0_15px_rgba(0,0,0,0.8)]">
                {banner.title}
              </h2>
              <p className="text-white/90 text-sm drop-shadow-lg">
                {banner.subtitle}
              </p>
            </div>
          </div>
        ))}
        
        {/* Pagination Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {banners.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                i === currentIndex 
                  ? "w-5 bg-white shadow-[0_0_8px_rgba(255,255,255,0.5)]" 
                  : "w-2 bg-white/40"
              )}
            />
          ))}
        </div>
      </div>
      
      {/* Custom Animation Styles */}
      <style>{`
        @keyframes shine {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .animate-shine {
          animation: shine 3s ease-in-out infinite;
        }
      `}</style>
    </>
  );
}
