import { useState } from 'react';
import { 
  ArrowLeft, 
  Heart, 
  Share2, 
  Download, 
  MessageCircle, 
  Play, 
  ChevronLeft, 
  ChevronRight,
  MoreHorizontal
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Work {
  id: number;
  image: string;
  title: string;
  author: string;
  avatar: string;
  likes: number;
  isVideo?: boolean;
  description?: string;
}

interface WorkDetailPageProps {
  work: Work | null;
  onBack: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
}

const relatedWorks: Work[] = [
  {
    id: 9,
    image: '/images/asset_5.jpg',
    title: '未来战士',
    author: '科幻迷',
    avatar: '/images/avatar_4.jpg',
    likes: 156,
    isVideo: true,
  },
  {
    id: 10,
    image: '/images/asset_6.jpg',
    title: '仙侠世界',
    author: '古风爱好者',
    avatar: '/images/avatar_5.jpg',
    likes: 89,
    isVideo: false,
  },
  {
    id: 11,
    image: '/images/asset_7.jpg',
    title: '星际穿越',
    author: '宇宙探索',
    avatar: '/images/avatar_1.jpg',
    likes: 234,
    isVideo: true,
  },
  {
    id: 12,
    image: '/images/asset_8.jpg',
    title: '东方神韵',
    author: '水墨画家',
    avatar: '/images/avatar_2.jpg',
    likes: 67,
    isVideo: false,
  },
];

export function WorkDetailPage({ 
  work, 
  onBack, 
  onPrev, 
  onNext, 
  hasPrev = false, 
  hasNext = false 
}: WorkDetailPageProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(work?.likes || 0);

  if (!work) return null;

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center justify-between px-4 lg:px-6 py-3">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-white hover:text-green-400 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="hidden sm:inline">返回</span>
          </button>
          
          <h1 className="text-white font-semibold truncate max-w-[200px] sm:max-w-md">
            {work.title}
          </h1>
          
          <button className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white transition-colors">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row lg:h-[calc(100vh-60px)]">
        {/* Left - Image/Video */}
        <div className="flex-1 relative bg-[#0a0a0a] flex items-center justify-center min-h-[50vh] lg:min-h-0">
          {/* Navigation Arrows */}
          {hasPrev && (
            <button 
              onClick={onPrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/50 hover:bg-black/70 flex items-center justify-center text-white transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}
          {hasNext && (
            <button 
              onClick={onNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/50 hover:bg-black/70 flex items-center justify-center text-white transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}

          {/* Main Image */}
          <img 
            src={work.image} 
            alt={work.title}
            className="max-w-full max-h-[60vh] lg:max-h-[80vh] object-contain"
          />

          {/* Video Play Button */}
          {work.isVideo && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Play className="w-8 h-8 text-white fill-white ml-1" />
              </div>
            </div>
          )}
        </div>

        {/* Right - Info Panel */}
        <div className="w-full lg:w-[360px] bg-[#141414] lg:border-l border-white/5 flex flex-col lg:h-full lg:overflow-hidden">
          <div className="flex-1 overflow-y-auto">
            {/* Author Info */}
            <div className="p-4 border-b border-white/5">
              <div className="flex items-center gap-3">
                <img 
                  src={work.avatar} 
                  alt={work.author}
                  className="w-10 h-10 rounded-full object-cover border border-green-500/30"
                />
                <div className="flex-1">
                  <h3 className="text-white font-medium text-sm">{work.author}</h3>
                  <p className="text-gray-500 text-xs">刚刚发布</p>
                </div>
                <button className="px-4 py-1.5 bg-green-500 hover:bg-green-400 text-black text-xs font-medium rounded-full transition-colors">
                  关注
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-4">
              <h2 className="text-lg font-bold text-white mb-2">{work.title}</h2>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                {work.description || `这是一幅由 ${work.author} 创作的AI作品，使用了CandyAi的多模态创作工具生成。`}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {['AI绘画', 'CandyAiO1', '数字艺术'].map((tag) => (
                  <span key={tag} className="px-2.5 py-1 bg-white/5 text-gray-400 text-xs rounded-full">
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Stats */}
              <div className="flex items-center gap-4 text-xs text-gray-500 mb-5">
                <span>{likeCount} 点赞</span>
                <span>1.2k 浏览</span>
                <span>32 评论</span>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between gap-2 mb-6">
                <button 
                  onClick={handleLike}
                  className={cn(
                    "flex-1 flex flex-col items-center gap-1 py-3 rounded-xl transition-all",
                    isLiked 
                      ? "bg-pink-500/20 text-pink-500" 
                      : "bg-white/5 text-white hover:bg-white/10"
                  )}
                >
                  <Heart className={cn("w-5 h-5", isLiked && "fill-pink-500")} />
                  <span className="text-xs">点赞</span>
                </button>
                
                <button className="flex-1 flex flex-col items-center gap-1 py-3 bg-white/5 text-white rounded-xl hover:bg-white/10 transition-colors">
                  <MessageCircle className="w-5 h-5" />
                  <span className="text-xs">评论</span>
                </button>
                
                <button className="flex-1 flex flex-col items-center gap-1 py-3 bg-white/5 text-white rounded-xl hover:bg-white/10 transition-colors">
                  <Share2 className="w-5 h-5" />
                  <span className="text-xs">分享</span>
                </button>
                
                <button className="flex-1 flex flex-col items-center gap-1 py-3 bg-white/5 text-white rounded-xl hover:bg-white/10 transition-colors">
                  <Download className="w-5 h-5" />
                  <span className="text-xs">下载</span>
                </button>
              </div>
            </div>

            {/* Related Works */}
            <div className="px-4 pb-4">
              <h3 className="text-white font-medium text-sm mb-3">相关推荐</h3>
              <div className="grid grid-cols-2 gap-2">
                {relatedWorks.map((relatedWork) => (
                  <div 
                    key={relatedWork.id}
                    className="group relative bg-[#1a1a1a] rounded-lg overflow-hidden cursor-pointer hover:bg-[#222] transition-colors"
                  >
                    <div className="aspect-[4/3] relative overflow-hidden">
                      <img
                        src={relatedWork.image}
                        alt={relatedWork.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      {relatedWork.isVideo && (
                        <div className="absolute top-1.5 left-1.5 w-5 h-5 bg-black/50 rounded-full flex items-center justify-center">
                          <Play className="w-2.5 h-2.5 text-white fill-white" />
                        </div>
                      )}
                    </div>
                    <div className="p-2">
                      <p className="text-xs text-white truncate">{relatedWork.title}</p>
                      <p className="text-[10px] text-gray-500 truncate">{relatedWork.author}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
