import { useState } from 'react';
import { cn } from '@/lib/utils';

const tabs = ['推荐', '关注', '活动'];

const categoriesByTab: Record<string, string[]> = {
  '推荐': ['发现', '短片', 'CandyAi O1', '新春佳节', '动作控制', 'CandyAi 2.6', '首尾帧', '赛博科幻', '壁纸海报', '动漫动画', '绘本插画'],
  '关注': ['全部关注', '图片', '视频', '最新发布'],
  '活动': ['全部活动', '热门活动', '创作大赛', '限时挑战'],
};

interface ContentFilterProps {
  onTabChange?: (tab: string) => void;
  onCategoryChange?: (category: string) => void;
}

export function ContentFilter({ onTabChange, onCategoryChange }: ContentFilterProps) {
  const [activeTab, setActiveTab] = useState('推荐');
  const [activeCategory, setActiveCategory] = useState('发现');

  // Get categories based on active tab
  const currentCategories = categoriesByTab[activeTab] || categoriesByTab['推荐'];

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
    // Reset category to first item of new tab
    setActiveCategory(categoriesByTab[tab][0]);
    if (onTabChange) onTabChange(tab);
    if (onCategoryChange) onCategoryChange(categoriesByTab[tab][0]);
  };

  const handleCategoryClick = (category: string) => {
    setActiveCategory(category);
    if (onCategoryChange) onCategoryChange(category);
  };

  return (
    <div className="space-y-4">
      {/* Desktop Layout */}
      <div className="hidden lg:block space-y-4">
        {/* Top Row */}
        <div className="flex items-center justify-between">
          {/* Tabs */}
          <div className="flex items-center gap-1">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => handleTabClick(tab)}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 relative",
                  activeTab === tab
                    ? "text-white"
                    : "text-gray-400 hover:text-white"
                )}
              >
                {tab}
                {activeTab === tab && (
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-green-500 rounded-full" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Categories - Dynamic based on active tab */}
        <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar pb-1">
          {currentCategories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryClick(category)}
              className={cn(
                "px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200",
                activeCategory === category
                  ? "bg-white text-black"
                  : "bg-[#141414] text-gray-400 hover:text-white hover:bg-[#1a1a1a]"
              )}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="lg:hidden space-y-3 px-4">
        {/* Tabs */}
        <div className="flex items-center gap-6">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => handleTabClick(tab)}
              className={cn(
                "py-2 text-base font-medium transition-all duration-200 relative",
                activeTab === tab
                  ? "text-white"
                  : "text-gray-500"
              )}
            >
              {tab}
              {activeTab === tab && (
                <span className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-green-500 rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* Categories - Dynamic based on active tab */}
        <div className="flex items-center gap-3 overflow-x-auto hide-scrollbar pb-1">
          {currentCategories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryClick(category)}
              className={cn(
                "px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200",
                activeCategory === category
                  ? "bg-white text-black"
                  : "bg-transparent text-gray-400"
              )}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
