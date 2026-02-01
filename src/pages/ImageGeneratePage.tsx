import { useState } from 'react';
import { 
  ArrowLeft, 
  Image as ImageIcon, 
  Video, 
  Bookmark, 
  FolderOpen,
  Sparkles,
  Wand2,
  Palette,
  ChevronDown,
  RefreshCw,
  Download,
  Maximize2,
  MoreHorizontal,
  Plus,
  Zap,
  ChevronRight,
  Music,
  Upload
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Work } from '@/App';

interface GeneratedImage {
  id: number;
  url: string;
  prompt: string;
  model: string;
  resolution: string;
  title: string;
  author: string;
  avatar: string;
  likes: number;
}

const mockGeneratedImages: GeneratedImage[] = [
  {
    id: 1,
    url: '/images/asset_3.jpg',
    prompt: '一个女孩在金字塔上',
    model: '图片 2.1',
    resolution: '2K 高清',
    title: '一颗闪烁的星',
    author: '逝去的时光22',
    avatar: '/images/avatar_1.jpg',
    likes: 11,
  },
  {
    id: 2,
    url: '/images/asset_4.jpg',
    prompt: '一个女孩在金字塔上',
    model: '图片 2.1',
    resolution: '2K 高清',
    title: '荷叶下的小女孩',
    author: '妈妈咪呀',
    avatar: '/images/avatar_2.jpg',
    likes: 57,
  },
  {
    id: 3,
    url: '/images/asset_5.jpg',
    prompt: '一个女孩在金字塔上',
    model: '图片 2.1',
    resolution: '2K 高清',
    title: '赛博朋克骑士',
    author: '堂堂',
    avatar: '/images/avatar_3.jpg',
    likes: 82,
  },
  {
    id: 4,
    url: '/images/asset_6.jpg',
    prompt: '一个女孩在金字塔上',
    model: '图片 2.1',
    resolution: '2K 高清',
    title: '白发剑客',
    author: 'Mick',
    avatar: '/images/avatar_4.jpg',
    likes: 86,
  },
];

const mockHistoryImages: GeneratedImage[] = [
  {
    id: 5,
    url: '/images/asset_7.jpg',
    prompt: '一个女孩在海边',
    model: '图片 2.1',
    resolution: '2K 高清',
    title: '宇宙漩涡',
    author: '星空漫步',
    avatar: '/images/avatar_5.jpg',
    likes: 120,
  },
  {
    id: 6,
    url: '/images/asset_8.jpg',
    prompt: '一个女孩在海边',
    model: '图片 2.1',
    resolution: '2K 高清',
    title: '水墨仙鹤',
    author: '东方意境',
    avatar: '/images/avatar_1.jpg',
    likes: 45,
  },
  {
    id: 7,
    url: '/images/asset_3.jpg',
    prompt: '一个女孩在海边',
    model: '图片 2.1',
    resolution: '2K 高清',
    title: '竹林听琴',
    author: '古风雅韵',
    avatar: '/images/avatar_2.jpg',
    likes: 78,
  },
  {
    id: 8,
    url: '/images/asset_4.jpg',
    prompt: '一个女孩在海边',
    model: '图片 2.1',
    resolution: '2K 高清',
    title: '雨中童趣',
    author: '温暖瞬间',
    avatar: '/images/avatar_3.jpg',
    likes: 92,
  },
];

const mockVideos = [
  {
    id: 101,
    url: '/images/asset_5.jpg',
    prompt: '赛博朋克城市',
    model: '视频 2.0',
    resolution: '1080P',
    title: '赛博朋克骑士',
    author: '堂堂',
    avatar: '/images/avatar_3.jpg',
    likes: 156,
  },
  {
    id: 102,
    url: '/images/asset_7.jpg',
    prompt: '宇宙探索',
    model: '视频 2.0',
    resolution: '1080P',
    title: '宇宙漩涡',
    author: '星空漫步',
    avatar: '/images/avatar_5.jpg',
    likes: 234,
  },
];

const mockAudios = [
  {
    id: 201,
    url: '/images/asset_3.jpg',
    prompt: '古风音乐',
    model: '音效 1.0',
    resolution: '高品质',
    title: '竹林听琴',
    author: '古风雅韵',
    avatar: '/images/avatar_2.jpg',
    likes: 89,
  },
];

const mockFavorites = [
  {
    id: 301,
    url: '/images/asset_4.jpg',
    prompt: '可爱女孩',
    model: '图片 2.1',
    resolution: '2K 高清',
    title: '荷叶下的小女孩',
    author: '妈妈咪呀',
    avatar: '/images/avatar_2.jpg',
    likes: 57,
  },
  {
    id: 302,
    url: '/images/asset_6.jpg',
    prompt: '武侠剑客',
    model: '图片 2.1',
    resolution: '2K 高清',
    title: '白发剑客',
    author: 'Mick',
    avatar: '/images/avatar_4.jpg',
    likes: 86,
  },
];

const referenceImages = [
  { id: 1, url: '/images/asset_3.jpg', name: '参考图1' },
  { id: 2, url: '/images/asset_4.jpg', name: '参考图2' },
  { id: 3, url: '/images/asset_5.jpg', name: '参考图3' },
  { id: 4, url: '/images/asset_6.jpg', name: '参考图4' },
];

const recommendedPrompts = ['慵懒胶片', '未来战役', '粘土蛋糕师'];

interface ImageGeneratePageProps {
  onBack: () => void;
  onWorkClick?: (work: Work) => void;
}

export function ImageGeneratePage({ onBack, onWorkClick }: ImageGeneratePageProps) {
  const [activeTab, setActiveTab] = useState('文生图');
  const [prompt, setPrompt] = useState('');
  const [aspectRatio] = useState('9:16');
  const [imageCount] = useState('4');
  const [resolution] = useState('2K 高清');
  const [filterTab, setFilterTab] = useState('全部');
  const [selectedReference, setSelectedReference] = useState<number | null>(null);

  const tabs = ['文生图', '参考生图', '风格转绘'];
  const filterTabs = [
    { key: '全部', icon: null },
    { key: '图片', icon: <ImageIcon className="w-4 h-4" /> },
    { key: '视频', icon: <Video className="w-4 h-4" /> },
    { key: '音频', icon: <Music className="w-4 h-4" /> },
  ];

  // Get content based on filter tab
  const getFilteredContent = () => {
    switch (filterTab) {
      case '图片':
        return { current: mockGeneratedImages, history: mockHistoryImages };
      case '视频':
        return { current: mockVideos, history: [] };
      case '音频':
        return { current: mockAudios, history: [] };
      case '我收藏的':
        return { current: mockFavorites, history: [] };
      default:
        return { current: mockGeneratedImages, history: mockHistoryImages };
    }
  };

  const { current: currentContent, history: historyContent } = getFilteredContent();

  const handleImageClick = (img: GeneratedImage) => {
    if (onWorkClick) {
      const work: Work = {
        id: img.id,
        image: img.url,
        title: img.title,
        author: img.author,
        avatar: img.avatar,
        likes: img.likes,
        isVideo: filterTab === '视频',
        description: img.prompt,
      };
      onWorkClick(work);
    }
  };

  // Mobile view
  const MobileView = () => (
    <div className="lg:hidden min-h-screen bg-black flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 border-b border-white/5">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="text-white">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <span className="text-white font-medium">图片生成</span>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 px-3 py-1.5 bg-white/5 rounded-lg">
            <span className="text-gray-400 text-sm">图片 2.1</span>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </div>
          <button className="flex items-center gap-1 text-gray-400 text-sm">
            <span>历史</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Tabs */}
      <div className="flex items-center gap-6 px-4 py-3 border-b border-white/5">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "text-base font-medium transition-all relative pb-2",
              activeTab === tab
                ? "text-white"
                : "text-gray-500"
            )}
          >
            {tab}
            {activeTab === tab && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-500 rounded-full" />
            )}
            {tab !== '文生图' && (
              <span className="absolute -top-1 -right-2 w-2 h-2 bg-red-500 rounded-full" />
            )}
          </button>
        ))}
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto pb-36">
        {activeTab === '文生图' && (
          <>
            {/* Platform Ad Banner */}
            <div className="mx-4 mt-4 p-4 bg-gradient-to-r from-green-500/20 to-green-600/10 border border-green-500/30 rounded-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                    <span className="text-black font-bold text-sm">O1</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-white font-medium text-sm">图片 O1 模型重磅升级</span>
                      <span className="px-1.5 py-0.5 bg-green-500 text-black text-[10px] font-bold rounded">NEW</span>
                    </div>
                    <span className="text-gray-400 text-xs">更强效果，更全能力</span>
                  </div>
                </div>
                <button className="px-3 py-1.5 bg-green-500 hover:bg-green-400 text-black text-xs font-medium rounded-lg transition-colors">
                  立即尝试
                </button>
              </div>
            </div>

            {/* Prompt Input */}
            <div className="px-4 py-4">
              <div className="mb-2">
                <span className="text-white font-medium text-sm">创意描述</span>
                <span className="text-gray-500 text-xs ml-1">(必填)</span>
              </div>
              <div className="relative">
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="请描述你想生成的图片内容，或使用 DeepSeek反推 描述图片，也可查看 使用指南 提升生成效果"
                  className="w-full h-40 p-4 bg-[#141414] border border-white/10 rounded-xl text-white text-sm placeholder:text-gray-500 resize-none focus:outline-none focus:border-green-500/50 transition-colors"
                />
                <div className="absolute bottom-3 right-3 flex items-center gap-2">
                  <button className="p-2 text-gray-400 hover:text-white transition-colors">
                    <Zap className="w-4 h-4" />
                  </button>
                  <span className="text-gray-600 text-xs">|</span>
                  <button className="flex items-center gap-1 px-2 py-1 text-gray-400 hover:text-white transition-colors text-xs">
                    <span className="font-medium">DeepSeek</span>
                  </button>
                </div>
              </div>

              {/* Recommended Prompts */}
              <div className="mt-4 flex items-center gap-2 flex-wrap">
                <span className="text-gray-500 text-xs">推荐:</span>
                {recommendedPrompts.map((p) => (
                  <button
                    key={p}
                    onClick={() => setPrompt(p)}
                    className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-gray-300 text-xs rounded-full transition-colors"
                  >
                    {p}
                  </button>
                ))}
                <button className="p-1.5 text-gray-400 hover:text-white transition-colors">
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>

              {/* Disclaimer */}
              <p className="mt-4 text-gray-600 text-xs flex items-center gap-1">
                <span className="w-4 h-4 rounded-full border border-gray-600 flex items-center justify-center text-[10px]">i</span>
                内容由AI生成，禁止利用功能从事违法活动
              </p>
            </div>
          </>
        )}

        {activeTab === '参考生图' && (
          <div className="px-4 py-4">
            {/* Reference Image Upload */}
            <div className="mb-4">
              <div className="mb-2">
                <span className="text-white font-medium text-sm">参考图</span>
                <span className="text-gray-500 text-xs ml-1">(选填)</span>
              </div>
              <div className="flex items-center gap-3 overflow-x-auto hide-scrollbar pb-2">
                {/* Upload Button */}
                <button className="flex-shrink-0 w-20 h-20 rounded-xl border-2 border-dashed border-white/20 flex flex-col items-center justify-center gap-1 text-gray-400 hover:border-green-500/50 hover:text-green-400 transition-colors">
                  <Upload className="w-6 h-6" />
                  <span className="text-xs">上传</span>
                </button>
                {/* Reference Images */}
                {referenceImages.map((img) => (
                  <button
                    key={img.id}
                    onClick={() => setSelectedReference(img.id)}
                    className={cn(
                      "flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden relative transition-all",
                      selectedReference === img.id ? "ring-2 ring-green-500" : ""
                    )}
                  >
                    <img src={img.url} alt={img.name} className="w-full h-full object-cover" />
                    {selectedReference === img.id && (
                      <div className="absolute inset-0 bg-green-500/20 flex items-center justify-center">
                        <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                          <Sparkles className="w-3 h-3 text-black" />
                        </div>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Prompt Input */}
            <div className="mb-4">
              <div className="mb-2">
                <span className="text-white font-medium text-sm">创意描述</span>
                <span className="text-gray-500 text-xs ml-1">(必填)</span>
              </div>
              <div className="relative">
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="请描述你想生成的图片内容，或使用 DeepSeek反推 描述图片"
                  className="w-full h-32 p-4 bg-[#141414] border border-white/10 rounded-xl text-white text-sm placeholder:text-gray-500 resize-none focus:outline-none focus:border-green-500/50 transition-colors"
                />
              </div>
            </div>

            {/* Disclaimer */}
            <p className="text-gray-600 text-xs flex items-center gap-1">
              <span className="w-4 h-4 rounded-full border border-gray-600 flex items-center justify-center text-[10px]">i</span>
              内容由AI生成，禁止利用功能从事违法活动
            </p>
          </div>
        )}

        {activeTab === '风格转绘' && (
          <div className="px-4 py-4">
            <div className="flex flex-col items-center justify-center py-20 text-gray-500">
              <Palette className="w-16 h-16 mb-4 opacity-30" />
              <p className="text-lg">风格转绘功能即将上线</p>
              <p className="text-sm mt-2">敬请期待</p>
            </div>
          </div>
        )}
      </div>

      {/* Fixed Bottom Controls */}
      <div className="fixed bottom-0 left-0 right-0 bg-black border-t border-white/5 px-4 py-3 z-50">
        <div className="flex items-center gap-2 mb-3">
          <button className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-white/5 rounded-lg text-gray-300 text-sm transition-colors">
            <span>{aspectRatio}</span>
            <ChevronDown className="w-4 h-4" />
          </button>
          <button className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-white/5 rounded-lg text-gray-300 text-sm transition-colors">
            <span>{imageCount}张</span>
            <ChevronDown className="w-4 h-4" />
          </button>
          <button className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-white/5 rounded-lg text-gray-300 text-sm transition-colors">
            <span>{resolution}</span>
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
        <button className="w-full py-3 bg-green-500 hover:bg-green-400 text-black font-semibold rounded-xl transition-colors flex items-center justify-center gap-2">
          <Sparkles className="w-5 h-5" />
          生成
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile View */}
      <MobileView />

      {/* Desktop View */}
      <div className="hidden lg:flex h-screen bg-black overflow-hidden">
        {/* Left Sidebar */}
        <aside className="w-[72px] bg-[#0a0a0a] border-r border-white/5 flex flex-col items-center py-4 z-50 shrink-0">
          <div className="mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-black" />
            </div>
          </div>
          <nav className="flex-1 flex flex-col items-center gap-1">
            <button className="w-12 h-12 rounded-xl flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-all">
              <ImageIcon className="w-5 h-5" />
            </button>
            <button className="w-12 h-12 rounded-xl flex items-center justify-center bg-green-500/10 text-green-400">
              <Wand2 className="w-5 h-5" />
            </button>
            <button className="w-12 h-12 rounded-xl flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-all">
              <Video className="w-5 h-5" />
            </button>
            <button className="w-12 h-12 rounded-xl flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-all">
              <Palette className="w-5 h-5" />
            </button>
          </nav>
          <div className="flex flex-col items-center gap-2">
            <button className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-sm font-medium">
              U
            </button>
          </div>
        </aside>

        {/* Left Panel - Generation Settings */}
        <div className="w-[420px] bg-[#0a0a0a] border-r border-white/5 flex flex-col shrink-0 h-screen">
          {/* Header */}
          <div className="flex items-center gap-4 px-4 py-3 border-b border-white/5 shrink-0">
            <button onClick={onBack} className="text-white hover:text-green-400 transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-white font-semibold text-lg">图片生成</h1>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-lg text-sm text-gray-400 cursor-pointer hover:bg-white/10 transition-colors">
              <span>图片 2.1</span>
              <ChevronDown className="w-4 h-4" />
            </div>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-1 px-4 py-3 border-b border-white/5 shrink-0">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-all relative",
                  activeTab === tab
                    ? "text-white"
                    : "text-gray-500 hover:text-gray-300"
                )}
              >
                {tab}
                {activeTab === tab && tab !== '文生图' && (
                  <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-500 rounded-full" />
                )}
              </button>
            ))}
          </div>

          {/* Scrollable Content Area */}
          <div className="flex-1 overflow-y-auto min-h-0">
            {activeTab === '文生图' && (
              <>
                {/* Platform Ad Banner */}
                <div className="mx-4 mt-4 p-4 bg-gradient-to-r from-green-500/20 to-green-600/10 border border-green-500/30 rounded-xl">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                        <span className="text-black font-bold">O1</span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-white font-medium">图片 O1 模型重磅升级</span>
                          <span className="px-1.5 py-0.5 bg-green-500 text-black text-[10px] font-bold rounded">NEW</span>
                        </div>
                        <span className="text-gray-400 text-sm">更强效果，更全能力</span>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-green-500 hover:bg-green-400 text-black text-sm font-medium rounded-lg transition-colors">
                      立即尝试
                    </button>
                  </div>
                </div>

                {/* Prompt Input */}
                <div className="px-4 py-4">
                  <div className="mb-2">
                    <span className="text-white font-medium">创意描述</span>
                    <span className="text-gray-500 text-sm ml-1">(必填)</span>
                  </div>
                  <div className="relative">
                    <textarea
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder="请描述你想生成的图片内容，或使用 DeepSeek反推 描述图片，也可查看 使用指南 提升生成效果"
                      className="w-full h-32 p-4 bg-[#141414] border border-white/10 rounded-xl text-white text-sm placeholder:text-gray-500 resize-none focus:outline-none focus:border-green-500/50 transition-colors"
                    />
                    <div className="absolute bottom-3 right-3 flex items-center gap-2">
                      <button className="p-2 text-gray-400 hover:text-white transition-colors">
                        <Zap className="w-4 h-4" />
                      </button>
                      <span className="text-gray-600 text-xs">|</span>
                      <button className="flex items-center gap-1 px-2 py-1 text-gray-400 hover:text-white transition-colors text-xs">
                        <span className="font-medium">DeepSeek</span>
                      </button>
                    </div>
                  </div>

                  {/* Recommended Prompts */}
                  <div className="mt-4 flex items-center gap-2 flex-wrap">
                    <span className="text-gray-500 text-sm">推荐:</span>
                    {recommendedPrompts.map((p) => (
                      <button
                        key={p}
                        onClick={() => setPrompt(p)}
                        className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-gray-300 text-sm rounded-full transition-colors"
                      >
                        {p}
                      </button>
                    ))}
                    <button className="p-1.5 text-gray-400 hover:text-white transition-colors">
                      <RefreshCw className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </>
            )}

            {activeTab === '参考生图' && (
              <div className="px-4 py-4">
                {/* Reference Image Upload */}
                <div className="mb-4">
                  <div className="mb-2">
                    <span className="text-white font-medium">参考图</span>
                    <span className="text-gray-500 text-sm ml-1">(选填)</span>
                  </div>
                  <div className="flex items-center gap-3 overflow-x-auto hide-scrollbar pb-2">
                    {/* Upload Button */}
                    <button className="flex-shrink-0 w-24 h-24 rounded-xl border-2 border-dashed border-white/20 flex flex-col items-center justify-center gap-1 text-gray-400 hover:border-green-500/50 hover:text-green-400 transition-colors">
                      <Upload className="w-6 h-6" />
                      <span className="text-xs">上传图片</span>
                    </button>
                    {/* Reference Images */}
                    {referenceImages.map((img) => (
                      <button
                        key={img.id}
                        onClick={() => setSelectedReference(img.id)}
                        className={cn(
                          "flex-shrink-0 w-24 h-24 rounded-xl overflow-hidden relative transition-all",
                          selectedReference === img.id ? "ring-2 ring-green-500" : ""
                        )}
                      >
                        <img src={img.url} alt={img.name} className="w-full h-full object-cover" />
                        {selectedReference === img.id && (
                          <div className="absolute inset-0 bg-green-500/20 flex items-center justify-center">
                            <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                              <Sparkles className="w-3 h-3 text-black" />
                            </div>
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Prompt Input */}
                <div className="mb-4">
                  <div className="mb-2">
                    <span className="text-white font-medium">创意描述</span>
                    <span className="text-gray-500 text-sm ml-1">(必填)</span>
                  </div>
                  <div className="relative">
                    <textarea
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder="请描述你想生成的图片内容，或使用 DeepSeek反推 描述图片"
                      className="w-full h-32 p-4 bg-[#141414] border border-white/10 rounded-xl text-white text-sm placeholder:text-gray-500 resize-none focus:outline-none focus:border-green-500/50 transition-colors"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === '风格转绘' && (
              <div className="flex flex-col items-center justify-center py-20 text-gray-500">
                <Palette className="w-16 h-16 mb-4 opacity-30" />
                <p className="text-lg">风格转绘功能即将上线</p>
                <p className="text-sm mt-2">敬请期待</p>
              </div>
            )}
          </div>

          {/* Fixed Bottom Controls */}
          <div className="px-4 py-4 border-t border-white/5 bg-[#0a0a0a] shrink-0">
            <div className="flex items-center gap-2 mb-3">
              <button className="flex items-center gap-2 px-3 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-300 text-sm transition-colors">
                <span>{aspectRatio}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              <button className="flex items-center gap-2 px-3 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-300 text-sm transition-colors">
                <span>{imageCount}张</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              <button className="flex items-center gap-2 px-3 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-300 text-sm transition-colors">
                <span>{resolution}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
            <button className="w-full py-3 bg-green-500 hover:bg-green-400 text-black font-semibold rounded-xl transition-colors flex items-center justify-center gap-2">
              <Sparkles className="w-5 h-5" />
              生成
            </button>
          </div>
        </div>

        {/* Right Panel - Results */}
        <div className="flex-1 bg-black flex flex-col min-w-0 h-screen">
          {/* Top Bar - Fixed */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 shrink-0">
            <div className="flex items-center gap-1">
              {filterTabs.map(({ key, icon }) => (
                <button
                  key={key}
                  onClick={() => setFilterTab(key)}
                  className={cn(
                    "flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                    filterTab === key
                      ? "bg-white/10 text-white"
                      : "text-gray-500 hover:text-gray-300"
                  )}
                >
                  {icon}
                  {key}
                </button>
              ))}
              <button 
                onClick={() => setFilterTab('我收藏的')}
                className={cn(
                  "flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ml-2",
                  filterTab === '我收藏的'
                    ? "bg-white/10 text-white"
                    : "text-gray-500 hover:text-gray-300"
                )}
              >
                <Bookmark className="w-4 h-4" />
                我收藏的
              </button>
            </div>
            <button className="flex items-center gap-2 px-3 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-300 text-sm transition-colors">
              <FolderOpen className="w-4 h-4" />
              <span>资产管理</span>
            </button>
          </div>

          {/* Content - Scrollable */}
          <div className="flex-1 overflow-y-auto p-4">
            {/* Current Generation */}
            {currentContent.length > 0 && (
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-lg">
                    {filterTab === '视频' ? <Video className="w-4 h-4 text-green-400" /> : 
                     filterTab === '音频' ? <Music className="w-4 h-4 text-green-400" /> :
                     <ImageIcon className="w-4 h-4 text-green-400" />}
                    <span className="text-white text-sm">{filterTab === '全部' ? '文生图' : filterTab}</span>
                  </div>
                  <span className="text-gray-500">|</span>
                  <span className="text-gray-400 text-sm">
                    {filterTab === '视频' ? '视频 2.0' : 
                     filterTab === '音频' ? '音效 1.0' : '图片 2.1'}
                  </span>
                  <span className="px-2 py-0.5 bg-white/5 text-gray-400 text-xs rounded">
                    {filterTab === '视频' ? '1080P' : 
                     filterTab === '音频' ? '高品质' : '2K 高清'}
                  </span>
                  <div className="flex-1" />
                  <button className="p-2 text-gray-400 hover:text-white transition-colors">
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-gray-400 text-sm">
                    {filterTab === '我收藏的' ? '我的收藏作品' : 
                     currentContent[0]?.prompt || '创意作品'}
                  </span>
                  {filterTab !== '我收藏的' && (
                    <button className="p-1 text-gray-400 hover:text-white transition-colors">
                      <Plus className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
                  {currentContent.map((img) => (
                    <div 
                      key={img.id} 
                      onClick={() => handleImageClick(img)}
                      className="group relative aspect-[3/4] rounded-xl overflow-hidden bg-[#141414] cursor-pointer"
                    >
                      <img 
                        src={img.url} 
                        alt={img.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute top-2 left-2 px-2 py-0.5 bg-black/50 backdrop-blur-sm rounded text-[10px] text-white/80">
                        AI生成
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="absolute bottom-2 right-2 flex items-center gap-1">
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                            }}
                            className="p-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors"
                          >
                            <Download className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                            }}
                            className="p-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors"
                          >
                            <Maximize2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* History */}
            {historyContent.length > 0 && filterTab === '全部' && (
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-lg">
                    <ImageIcon className="w-4 h-4 text-green-400" />
                    <span className="text-white text-sm">文生图</span>
                  </div>
                  <span className="text-gray-500">|</span>
                  <span className="text-gray-400 text-sm">图片 2.1</span>
                  <span className="px-2 py-0.5 bg-white/5 text-gray-400 text-xs rounded">2K 高清</span>
                  <div className="flex-1" />
                  <button className="p-2 text-gray-400 hover:text-white transition-colors">
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-gray-400 text-sm">{historyContent[0]?.prompt || '历史作品'}</span>
                  <button className="p-1 text-gray-400 hover:text-white transition-colors">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
                  {historyContent.map((img) => (
                    <div 
                      key={img.id} 
                      onClick={() => handleImageClick(img)}
                      className="group relative aspect-[3/4] rounded-xl overflow-hidden bg-[#141414] cursor-pointer"
                    >
                      <img 
                        src={img.url} 
                        alt={img.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute top-2 left-2 px-2 py-0.5 bg-black/50 backdrop-blur-sm rounded text-[10px] text-white/80">
                        AI生成
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="absolute bottom-2 right-2 flex items-center gap-1">
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                            }}
                            className="p-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors"
                          >
                            <Download className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                            }}
                            className="p-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors"
                          >
                            <Maximize2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Empty State */}
            {currentContent.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 text-gray-500">
                <ImageIcon className="w-16 h-16 mb-4 opacity-30" />
                <p className="text-lg">暂无{filterTab === '我收藏的' ? '收藏' : filterTab}内容</p>
                <p className="text-sm mt-2">快去创作吧！</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
