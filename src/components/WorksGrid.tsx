import { useState } from 'react';
import { Heart, Play } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Work } from '@/App';

interface WorksGridProps {
  onWorkClick: (work: Work) => void;
}

const works: Work[] = [
  {
    id: 1,
    image: '/images/asset_3.jpg',
    title: '一颗闪烁的星',
    author: '逝去的时光22',
    avatar: '/images/avatar_1.jpg',
    likes: 11,
    isVideo: true,
    description: '竹林深处，一位白衣少年正在抚琴，粉色的蝴蝶在周围翩翩起舞，如梦似幻的场景。',
  },
  {
    id: 2,
    image: '/images/asset_4.jpg',
    title: '荷叶下的小女孩',
    author: '妈妈咪呀',
    avatar: '/images/avatar_2.jpg',
    likes: 57,
    isVideo: true,
    description: '雨中，可爱的小女孩躲在巨大的荷叶下，仰头望着天空，充满童趣的画面。',
  },
  {
    id: 3,
    image: '/images/asset_5.jpg',
    title: '赛博朋克骑士',
    author: '堂堂',
    avatar: '/images/avatar_3.jpg',
    likes: 82,
    isVideo: true,
    description: '未来都市中，身穿黑色战甲的骑士骑着发光摩托，在霓虹灯下飞驰。',
  },
  {
    id: 4,
    image: '/images/asset_6.jpg',
    title: '白发剑客',
    author: 'Mick',
    avatar: '/images/avatar_4.jpg',
    likes: 86,
    isVideo: true,
    description: '白发剑客静坐山巅，俯瞰云海，意境深远，充满东方武侠韵味。',
  },
  {
    id: 5,
    image: '/images/asset_7.jpg',
    title: '宇宙漩涡',
    author: '星空漫步',
    avatar: '/images/avatar_5.jpg',
    likes: 120,
    isVideo: true,
    description: '神秘的宇宙漩涡，星光流转，仿佛通往另一个维度的入口。',
  },
  {
    id: 6,
    image: '/images/asset_8.jpg',
    title: '水墨仙鹤',
    author: '东方意境',
    avatar: '/images/avatar_1.jpg',
    likes: 45,
    isVideo: false,
    description: '传统水墨风格的仙鹤图，笔触流畅，意境悠远，展现东方美学。',
  },
  {
    id: 7,
    image: '/images/asset_3.jpg',
    title: '竹林听琴',
    author: '古风雅韵',
    avatar: '/images/avatar_2.jpg',
    likes: 78,
    isVideo: true,
    description: '竹林深处，琴声悠扬，一位雅士正在抚琴自娱。',
  },
  {
    id: 8,
    image: '/images/asset_4.jpg',
    title: '雨中童趣',
    author: '温暖瞬间',
    avatar: '/images/avatar_3.jpg',
    likes: 92,
    isVideo: true,
    description: '雨水滴落，孩童天真烂漫的笑容，记录下这温暖的瞬间。',
  },
];

export function WorksGrid({ onWorkClick }: WorksGridProps) {
  const [likedWorks, setLikedWorks] = useState<Set<number>>(new Set());

  const toggleLike = (id: number) => {
    setLikedWorks((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  return (
    <>
      {/* Desktop Layout */}
      <div className="hidden lg:grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {works.map((work) => (
          <WorkCard 
            key={work.id} 
            work={work} 
            isLiked={likedWorks.has(work.id)}
            onToggleLike={() => toggleLike(work.id)}
            onClick={() => onWorkClick(work)}
          />
        ))}
      </div>

      {/* Mobile Layout - 2 Columns */}
      <div className="lg:hidden grid grid-cols-2 gap-3 px-4 pb-20">
        {works.map((work) => (
          <WorkCard 
            key={work.id} 
            work={work} 
            isLiked={likedWorks.has(work.id)}
            onToggleLike={() => toggleLike(work.id)}
            onClick={() => onWorkClick(work)}
            isMobile
          />
        ))}
      </div>
    </>
  );
}

interface WorkCardProps {
  work: Work;
  isLiked: boolean;
  onToggleLike: () => void;
  onClick: () => void;
  isMobile?: boolean;
}

function WorkCard({ work, isLiked, onToggleLike, onClick, isMobile }: WorkCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "group relative bg-[#141414] rounded-xl overflow-hidden cursor-pointer",
        isMobile && "rounded-lg"
      )}
    >
      {/* Image */}
      <div className={cn("relative overflow-hidden", isMobile ? "aspect-[3/4]" : "aspect-[3/4]")}>
        <img
          src={work.image}
          alt={work.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Video Indicator */}
        {work.isVideo && (
          <div className={cn(
            "absolute bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center",
            isMobile ? "top-2 left-2 w-6 h-6" : "top-3 left-3 w-8 h-8"
          )}>
            <Play className={cn("text-white fill-white", isMobile ? "w-3 h-3" : "w-4 h-4")} />
          </div>
        )}
        
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Info */}
      <div className={cn(isMobile ? "p-2" : "p-3")}>
        {/* Author */}
        <div className="flex items-center gap-2 mb-1">
          <img
            src={work.avatar}
            alt={work.author}
            className={cn("rounded-full object-cover", isMobile ? "w-4 h-4" : "w-5 h-5")}
          />
          <span className={cn("text-gray-400 truncate", isMobile ? "text-[10px]" : "text-xs")}>
            {work.author}
          </span>
        </div>
        
        {/* Title & Likes */}
        <div className="flex items-center justify-between">
          <span className={cn("text-white truncate flex-1", isMobile ? "text-xs" : "text-sm")}>
            {work.title}
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleLike();
            }}
            className="flex items-center gap-1 text-xs text-gray-400 hover:text-pink-500 transition-colors"
          >
            <Heart
              className={cn(
                "transition-all",
                isLiked && "fill-pink-500 text-pink-500 scale-110",
                isMobile ? "w-3 h-3" : "w-4 h-4"
              )}
            />
            <span className={isMobile ? "text-[10px]" : ""}>{work.likes + (isLiked ? 1 : 0)}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
