import { useState } from 'react';
import { 
  ArrowLeft,
  Search,
  FolderOpen,
  ChevronDown,
  CheckSquare,
  ListFilter,
  LayoutGrid,
  Menu,
  MessageCircle,
  Folder,
  User
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Asset {
  id: number;
  url: string;
  title: string;
  createdAt: string;
  isFavorite: boolean;
}

const mockAssets: Asset[] = [
  { id: 1, url: '/images/asset_3.jpg', title: '金字塔女孩1', createdAt: '2024-01-20', isFavorite: false },
  { id: 2, url: '/images/asset_4.jpg', title: '金字塔女孩2', createdAt: '2024-01-19', isFavorite: true },
  { id: 3, url: '/images/asset_5.jpg', title: '金字塔女孩3', createdAt: '2024-01-18', isFavorite: false },
  { id: 4, url: '/images/asset_6.jpg', title: '金字塔女孩4', createdAt: '2024-01-17', isFavorite: false },
  { id: 5, url: '/images/asset_7.jpg', title: '海边日落1', createdAt: '2024-01-16', isFavorite: true },
  { id: 6, url: '/images/asset_8.jpg', title: '海边日落2', createdAt: '2024-01-15', isFavorite: false },
  { id: 7, url: '/images/asset_3.jpg', title: '海边日落3', createdAt: '2024-01-14', isFavorite: false },
  { id: 8, url: '/images/asset_4.jpg', title: '海边日落4', createdAt: '2024-01-13', isFavorite: true },
];

interface AssetsPageProps {
  onBack: () => void;
  onHomeClick?: () => void;
  onProfileClick?: () => void;
}

export function AssetsPage({ onBack, onHomeClick, onProfileClick }: AssetsPageProps) {
  const [activeTab, setActiveTab] = useState('创作资产');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('全部类型');
  const [dateFilter, setDateFilter] = useState('日期筛选');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [isBatchMode, setIsBatchMode] = useState(false);
  const [sortOrder, setSortOrder] = useState<'time' | 'name'>('time');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedAssets, setSelectedAssets] = useState<Set<number>>(new Set());

  const tabs = ['创作资产', '历史上传', '图片编辑', '灵动画布', '主体资产', '预设提示词'];
  const typeOptions = ['全部类型', '图片', '视频', '音频'];
  const dateOptions = ['日期筛选', '今天', '最近7天', '最近30天', '最近90天'];

  const filteredAssets = mockAssets.filter(asset => {
    if (showFavoritesOnly && !asset.isFavorite) return false;
    if (searchQuery && !asset.title.includes(searchQuery)) return false;
    return true;
  });

  const toggleAssetSelection = (id: number) => {
    const newSet = new Set(selectedAssets);
    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      newSet.add(id);
    }
    setSelectedAssets(newSet);
  };

  // Mobile View
  const MobileView = () => (
    <div className="lg:hidden min-h-screen bg-black flex flex-col pb-16">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 border-b border-white/5">
        <button onClick={onBack} className="text-white">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="text-white font-medium">资产</span>
        <div className="w-5" />
      </header>

      {/* Tabs */}
      <div className="flex items-center gap-4 px-4 py-3 border-b border-white/5 overflow-x-auto hide-scrollbar">
        {tabs.slice(0, 5).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "text-sm font-medium whitespace-nowrap transition-all relative pb-2",
              activeTab === tab
                ? "text-green-400"
                : "text-gray-500"
            )}
          >
            {tab}
            {activeTab === tab && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-400 rounded-full" />
            )}
          </button>
        ))}
      </div>

      {/* Filter Bar */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-white/5">
        <button className="flex items-center gap-1 px-3 py-1.5 bg-white/5 rounded-lg text-white text-sm">
          <Menu className="w-4 h-4" />
          <span>文件夹</span>
        </button>
        <button className="flex items-center gap-1 text-gray-400 text-sm">
          <span>{selectedType}</span>
          <ChevronDown className="w-4 h-4" />
        </button>
        <button className="flex items-center gap-1 text-gray-400 text-sm">
          <span>{dateFilter}</span>
          <ChevronDown className="w-4 h-4" />
        </button>
        <div className="flex-1" />
        <button 
          onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
          className={cn(
            "flex items-center gap-1 text-sm",
            showFavoritesOnly ? "text-green-400" : "text-gray-400"
          )}
        >
          <CheckSquare className="w-4 h-4" />
          <span>仅收藏</span>
        </button>
      </div>

      {/* Batch Operation */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/5">
        <button 
          onClick={() => setIsBatchMode(!isBatchMode)}
          className={cn(
            "flex items-center gap-2 text-sm",
            isBatchMode ? "text-green-400" : "text-gray-400"
          )}
        >
          <CheckSquare className="w-4 h-4" />
          <span>批量操作</span>
        </button>
      </div>

      {/* Asset Grid */}
      <div className="flex-1 p-4">
        <div className="grid grid-cols-3 gap-2">
          {filteredAssets.map((asset) => (
            <div
              key={asset.id}
              onClick={() => isBatchMode && toggleAssetSelection(asset.id)}
              className={cn(
                "relative aspect-[3/4] rounded-lg overflow-hidden bg-[#141414] cursor-pointer",
                isBatchMode && selectedAssets.has(asset.id) && "ring-2 ring-green-400"
              )}
            >
              <img
                src={asset.url}
                alt={asset.title}
                className="w-full h-full object-cover"
              />
              {/* Watermark */}
              <div className="absolute bottom-1 right-1 text-[8px] text-white/60">
                CandyAi
              </div>
              {/* Selection Checkbox */}
              {isBatchMode && (
                <div className={cn(
                  "absolute top-2 left-2 w-5 h-5 rounded border-2 flex items-center justify-center",
                  selectedAssets.has(asset.id) 
                    ? "bg-green-500 border-green-500" 
                    : "border-white/50"
                )}>
                  {selectedAssets.has(asset.id) && (
                    <CheckSquare className="w-3 h-3 text-black" />
                  )}
                </div>
              )}
              {/* Favorite Indicator */}
              {asset.isFavorite && !isBatchMode && (
                <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-green-500/80 flex items-center justify-center">
                  <span className="text-[10px]">★</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-[#0a0a0a] border-t border-white/5 flex items-center justify-around py-2 z-50">
        <button 
          onClick={onHomeClick}
          className="flex flex-col items-center gap-1 py-1 px-6 text-gray-500"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="text-xs">创意圈</span>
        </button>
        <button className="flex flex-col items-center gap-1 py-1 px-6 text-green-400">
          <Folder className="w-5 h-5" />
          <span className="text-xs">资产</span>
        </button>
        <button 
          onClick={onProfileClick}
          className="flex flex-col items-center gap-1 py-1 px-6 text-gray-500"
        >
          <User className="w-5 h-5" />
          <span className="text-xs">我的</span>
        </button>
      </nav>
    </div>
  );

  return (
    <>
      {/* Mobile View */}
      <MobileView />

      {/* Desktop View */}
      <div className="hidden lg:flex h-screen bg-black overflow-hidden">
        {/* Left Sidebar - Simplified for Assets */}
        <aside className="w-[72px] bg-[#0a0a0a] border-r border-white/5 flex flex-col items-center py-4 z-50 shrink-0">
          <div className="mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
              <span className="text-black font-bold">K</span>
            </div>
          </div>
          <nav className="flex-1 flex flex-col items-center gap-1">
            <button 
              onClick={onHomeClick}
              className="w-12 h-12 rounded-xl flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-all"
            >
              <MessageCircle className="w-5 h-5" />
            </button>
            <button className="w-12 h-12 rounded-xl flex items-center justify-center bg-green-500/10 text-green-400">
              <FolderOpen className="w-5 h-5" />
            </button>
            <button className="w-12 h-12 rounded-xl flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-all">
              <span className="text-xs font-bold">O1</span>
            </button>
          </nav>
          <div className="flex flex-col items-center gap-2">
            <button 
              onClick={onProfileClick}
              className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-sm font-medium"
            >
              U
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-w-0 h-screen">
          {/* Header */}
          <header className="flex items-center justify-between px-6 py-4 border-b border-white/5 shrink-0">
            {/* Tabs */}
            <div className="flex items-center gap-6">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "text-sm font-medium transition-all relative pb-1",
                    activeTab === tab
                      ? "text-green-400"
                      : "text-gray-500 hover:text-gray-300"
                  )}
                >
                  {tab}
                  {activeTab === tab && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-400 rounded-full" />
                  )}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜索"
                className="w-full pl-10 pr-4 py-2 bg-[#141414] border border-white/10 rounded-lg text-white text-sm placeholder:text-gray-500 outline-none focus:border-green-500/50 transition-colors"
              />
            </div>
          </header>

          {/* Filter Bar */}
          <div className="flex items-center justify-between px-6 py-3 border-b border-white/5 shrink-0">
            <div className="flex items-center gap-4">
              {/* Folder */}
              <button className="flex items-center gap-2 px-3 py-2 bg-white/5 rounded-lg text-white text-sm">
                <Menu className="w-4 h-4" />
                <span>文件夹</span>
              </button>

              {/* Type Filter */}
              <div className="relative group">
                <button className="flex items-center gap-1 text-gray-400 text-sm hover:text-white transition-colors">
                  <span>{selectedType}</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                <div className="absolute top-full left-0 mt-2 w-32 bg-[#1a1a1a] border border-white/10 rounded-xl overflow-hidden hidden group-hover:block z-20">
                  {typeOptions.map((type) => (
                    <button
                      key={type}
                      onClick={() => setSelectedType(type)}
                      className={cn(
                        "w-full px-4 py-2 text-left text-sm hover:bg-white/5 transition-colors",
                        selectedType === type ? "text-green-400" : "text-white"
                      )}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="w-px h-4 bg-white/10" />

              {/* Date Filter */}
              <div className="relative group">
                <button className="flex items-center gap-1 text-gray-400 text-sm hover:text-white transition-colors">
                  <span>{dateFilter}</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                <div className="absolute top-full left-0 mt-2 w-32 bg-[#1a1a1a] border border-white/10 rounded-xl overflow-hidden hidden group-hover:block z-20">
                  {dateOptions.map((date) => (
                    <button
                      key={date}
                      onClick={() => setDateFilter(date)}
                      className={cn(
                        "w-full px-4 py-2 text-left text-sm hover:bg-white/5 transition-colors",
                        dateFilter === date ? "text-green-400" : "text-white"
                      )}
                    >
                      {date}
                    </button>
                  ))}
                </div>
              </div>

              <div className="w-px h-4 bg-white/10" />

              {/* Favorites Only */}
              <button 
                onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                className={cn(
                  "flex items-center gap-2 text-sm transition-colors",
                  showFavoritesOnly ? "text-green-400" : "text-gray-400 hover:text-white"
                )}
              >
                <CheckSquare className="w-4 h-4" />
                <span>我收藏的</span>
              </button>
            </div>

            <div className="flex items-center gap-4">
              {/* Batch Operation */}
              <button 
                onClick={() => {
                  setIsBatchMode(!isBatchMode);
                  setSelectedAssets(new Set());
                }}
                className={cn(
                  "flex items-center gap-2 text-sm transition-colors",
                  isBatchMode ? "text-green-400" : "text-gray-400 hover:text-white"
                )}
              >
                <CheckSquare className="w-4 h-4" />
                <span>批量操作</span>
              </button>

              <div className="w-px h-4 bg-white/10" />

              {/* Sort Order */}
              <button 
                onClick={() => setSortOrder(sortOrder === 'time' ? 'name' : 'time')}
                className="flex items-center gap-2 text-gray-400 text-sm hover:text-white transition-colors"
              >
                <ListFilter className="w-4 h-4" />
                <span>{sortOrder === 'time' ? '时间降序' : '名称排序'}</span>
              </button>

              {/* View Mode */}
              <button 
                onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
                className="flex items-center gap-2 text-gray-400 text-sm hover:text-white transition-colors"
              >
                <LayoutGrid className="w-4 h-4" />
                <span>{viewMode === 'grid' ? '平铺视图' : '列表视图'}</span>
              </button>
            </div>
          </div>

          {/* Asset Grid */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {filteredAssets.map((asset) => (
                <div
                  key={asset.id}
                  onClick={() => isBatchMode && toggleAssetSelection(asset.id)}
                  className={cn(
                    "relative aspect-[3/4] rounded-xl overflow-hidden bg-[#141414] cursor-pointer group",
                    isBatchMode && selectedAssets.has(asset.id) && "ring-2 ring-green-400"
                  )}
                >
                  <img
                    src={asset.url}
                    alt={asset.title}
                    className="w-full h-full object-cover transition-transform group-hover:scale-105"
                  />
                  {/* Watermark */}
                  <div className="absolute bottom-2 right-2 text-[10px] text-white/60">
                    CandyAi
                  </div>
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white text-sm">{asset.title}</span>
                  </div>
                  {/* Selection Checkbox */}
                  {isBatchMode && (
                    <div className={cn(
                      "absolute top-2 left-2 w-6 h-6 rounded border-2 flex items-center justify-center",
                      selectedAssets.has(asset.id) 
                        ? "bg-green-500 border-green-500" 
                        : "border-white/50"
                    )}>
                      {selectedAssets.has(asset.id) && (
                        <CheckSquare className="w-4 h-4 text-black" />
                      )}
                    </div>
                  )}
                  {/* Favorite Indicator */}
                  {asset.isFavorite && !isBatchMode && (
                    <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-green-500/80 flex items-center justify-center">
                      <span className="text-xs">★</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
