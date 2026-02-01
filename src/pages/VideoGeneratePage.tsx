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
  MoreHorizontal,
  Plus,
  Zap,
  ChevronRight,
  Music,
  ImagePlus,
  Info,
  Play,
  Type,
  Sliders
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Work } from '@/App';

interface GeneratedVideo {
  id: number;
  url: string;
  prompt: string;
  model: string;
  resolution: string;
  title: string;
  author: string;
  avatar: string;
  likes: number;
  duration: string;
}

const mockGeneratedVideos: GeneratedVideo[] = [
  {
    id: 1,
    url: '/images/asset_3.jpg',
    prompt: '一个女孩在金字塔上',
    model: '视频 2.6',
    resolution: '1080P',
    title: '金字塔上的女孩',
    author: '逝去的时光22',
    avatar: '/images/avatar_1.jpg',
    likes: 156,
    duration: '10s',
  },
  {
    id: 2,
    url: '/images/asset_4.jpg',
    prompt: '一个女孩在金字塔上',
    model: '视频 2.6',
    resolution: '1080P',
    title: '海边的女孩',
    author: '妈妈咪呀',
    avatar: '/images/avatar_2.jpg',
    likes: 234,
    duration: '10s',
  },
  {
    id: 3,
    url: '/images/asset_5.jpg',
    prompt: '赛博朋克骑士',
    model: '视频 2.6',
    resolution: '1080P',
    title: '赛博朋克骑士',
    author: '堂堂',
    avatar: '/images/avatar_3.jpg',
    likes: 312,
    duration: '10s',
  },
  {
    id: 4,
    url: '/images/asset_6.jpg',
    prompt: '白发剑客',
    model: '视频 2.6',
    resolution: '1080P',
    title: '白发剑客',
    author: 'Mick',
    avatar: '/images/avatar_4.jpg',
    likes: 189,
    duration: '10s',
  },
];

const mockHistoryVideos: GeneratedVideo[] = [
  {
    id: 5,
    url: '/images/asset_7.jpg',
    prompt: '宇宙漩涡',
    model: '视频 2.6',
    resolution: '1080P',
    title: '宇宙漩涡',
    author: '星空漫步',
    avatar: '/images/avatar_5.jpg',
    likes: 278,
    duration: '10s',
  },
  {
    id: 6,
    url: '/images/asset_8.jpg',
    prompt: '水墨仙鹤',
    model: '视频 2.6',
    resolution: '1080P',
    title: '水墨仙鹤',
    author: '东方意境',
    avatar: '/images/avatar_1.jpg',
    likes: 145,
    duration: '10s',
  },
];

interface VideoGeneratePageProps {
  onBack: () => void;
  onWorkClick?: (work: Work) => void;
}

export function VideoGeneratePage({ onBack, onWorkClick }: VideoGeneratePageProps) {
  const [activeTab, setActiveTab] = useState('文生视频');
  const [prompt, setPrompt] = useState('');
  const [videoResolution] = useState('1080P');
  const [videoDuration] = useState('10s');
  const [aspectRatio] = useState('16:9');
  const [videoCount] = useState('1条');
  const [audioSync, setAudioSync] = useState(true);
  const [filterTab, setFilterTab] = useState('全部');

  const tabs = ['文生视频', '图生视频', '动作控制', '多图参考', '多模态编辑'];
  const filterTabs = [
    { key: '全部', icon: null },
    { key: '图片', icon: <ImageIcon className="w-4 h-4" /> },
    { key: '视频', icon: <Video className="w-4 h-4" /> },
    { key: '音频', icon: <Music className="w-4 h-4" /> },
  ];

  const handleVideoClick = (video: GeneratedVideo) => {
    if (onWorkClick) {
      const work: Work = {
        id: video.id,
        image: video.url,
        title: video.title,
        author: video.author,
        avatar: video.avatar,
        likes: video.likes,
        isVideo: true,
        description: video.prompt,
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
            <span className="text-white font-medium">视频生成</span>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 px-3 py-1.5 bg-white/5 rounded-lg">
            <span className="text-gray-400 text-sm">视频 2.6</span>
            <span className="px-1.5 py-0.5 bg-green-500/20 text-green-400 text-[10px] rounded">Audio</span>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </div>
          <button className="flex items-center gap-1 text-gray-400 text-sm">
            <span>历史</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Tabs */}
      <div className="flex items-center gap-4 px-4 py-3 border-b border-white/5 overflow-x-auto hide-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "text-sm font-medium transition-all relative pb-2 whitespace-nowrap",
              activeTab === tab
                ? "text-white"
                : "text-gray-500"
            )}
          >
            {tab}
            {activeTab === tab && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-500 rounded-full" />
            )}
          </button>
        ))}
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto pb-44">
        {activeTab === '文生视频' && (
          <div className="px-4 py-4">
            {/* Prompt Input */}
            <div className="mb-4">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder='用引号""标注角色说话/唱歌内容，例如：角色唱"看那远方的星星"（中英文效果最佳）。点击查看视频 2.6 功能使用手册学习更多prompts写作技巧。'
                className="w-full h-40 p-4 bg-[#141414] border border-white/10 rounded-xl text-white text-sm placeholder:text-gray-500 resize-none focus:outline-none focus:border-green-500/50 transition-colors"
              />
              <div className="flex items-center justify-end gap-2 mt-2">
                <button className="p-2 text-gray-400 hover:text-white transition-colors">
                  <Zap className="w-4 h-4" />
                </button>
                <span className="text-gray-600 text-xs">|</span>
                <button className="flex items-center gap-1 px-2 py-1 text-gray-400 hover:text-white transition-colors text-xs">
                  <span className="font-medium">DeepSeek</span>
                </button>
              </div>
            </div>

            {/* Audio Sync Toggle */}
            <div className="flex items-center justify-between p-4 bg-[#141414] rounded-xl mb-4">
              <div className="flex items-center gap-2">
                <span className="text-white text-sm">音画同步</span>
                <Info className="w-4 h-4 text-gray-500" />
              </div>
              <button 
                onClick={() => setAudioSync(!audioSync)}
                className={cn(
                  "w-12 h-6 rounded-full transition-colors relative",
                  audioSync ? "bg-green-500" : "bg-gray-600"
                )}
              >
                <span className={cn(
                  "absolute top-1 w-4 h-4 rounded-full bg-white transition-all",
                  audioSync ? "left-7" : "left-1"
                )} />
              </button>
            </div>
          </div>
        )}

        {activeTab === '图生视频' && (
          <div className="px-4 py-4">
            {/* Frame Upload */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex-1">
                <div className="mb-2 text-white text-sm">首帧图</div>
                <button className="w-full aspect-video bg-[#141414] border border-dashed border-white/20 rounded-xl flex flex-col items-center justify-center gap-2 text-gray-400 hover:border-green-500/50 hover:text-green-400 transition-colors">
                  <ImagePlus className="w-6 h-6" />
                  <span className="text-xs">添加首帧图</span>
                </button>
              </div>
              <div className="flex-1">
                <div className="mb-2 text-white text-sm">尾帧图</div>
                <button className="w-full aspect-video bg-[#141414] border border-dashed border-white/20 rounded-xl flex flex-col items-center justify-center gap-2 text-gray-400 hover:border-green-500/50 hover:text-green-400 transition-colors">
                  <ImagePlus className="w-6 h-6" />
                  <span className="text-xs">添加尾帧图</span>
                </button>
              </div>
            </div>

            {/* Prompt Input */}
            <div className="mb-4">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder='用引号""标注角色说话/唱歌内容，并在说话主体后紧跟 @音色，以便更好绑定说话人和音色。例如：主持人 @温暖女声 说"看那远方的星星"。当前对中英文支持效果最佳。点击查看视频 2.6 功能使用手册学习更多prompts写作技巧。'
                className="w-full h-32 p-4 bg-[#141414] border border-white/10 rounded-xl text-white text-sm placeholder:text-gray-500 resize-none focus:outline-none focus:border-green-500/50 transition-colors"
              />
            </div>

            {/* Voice Selection */}
            <button className="flex items-center gap-2 px-4 py-2 bg-[#141414] rounded-lg text-gray-300 text-sm mb-4">
              <Music className="w-4 h-4" />
              <span>@选择音色</span>
            </button>
          </div>
        )}

        {activeTab === '多图参考' && (
          <div className="px-4 py-4">
            {/* Deprecation Notice */}
            <div className="p-4 bg-[#1a1a1a] rounded-xl mb-4">
              <p className="text-gray-400 text-sm mb-2">
                该入口即将下线，可前往CandyAiO1，使用全新多图参考和主体库
              </p>
              <button className="text-green-400 text-sm font-medium">
                立即尝试
              </button>
            </div>

            {/* Reference Images Upload */}
            <div className="mb-4">
              <button className="w-full aspect-[4/3] bg-[#141414] border border-dashed border-white/20 rounded-xl flex flex-col items-center justify-center gap-2 text-gray-400 hover:border-green-500/50 hover:text-green-400 transition-colors mb-2">
                <ImagePlus className="w-8 h-8" />
                <span className="text-sm">添加1~4张参考图</span>
                <span className="text-xs text-gray-500">历史创作</span>
              </button>
            </div>

            {/* Prompt Input */}
            <div className="mb-4">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="请描述你所上传的参考图中，主体的变化情况，或者不同主体之间的互动。你也可以查看使用指南来修改描述，以优化生成效果。"
                className="w-full h-32 p-4 bg-[#141414] border border-white/10 rounded-xl text-white text-sm placeholder:text-gray-500 resize-none focus:outline-none focus:border-green-500/50 transition-colors"
              />
            </div>
          </div>
        )}

        {activeTab === '动作控制' && (
          <div className="flex flex-col items-center justify-center py-20 text-gray-500">
            <Sliders className="w-16 h-16 mb-4 opacity-30" />
            <p className="text-lg">动作控制功能即将上线</p>
            <p className="text-sm mt-2">敬请期待</p>
          </div>
        )}

        {activeTab === '多模态编辑' && (
          <div className="flex flex-col items-center justify-center py-20 text-gray-500">
            <Type className="w-16 h-16 mb-4 opacity-30" />
            <p className="text-lg">多模态编辑功能即将上线</p>
            <p className="text-sm mt-2">敬请期待</p>
          </div>
        )}
      </div>

      {/* Fixed Bottom Controls */}
      <div className="fixed bottom-0 left-0 right-0 bg-black border-t border-white/5 px-4 py-3 z-50">
        <div className="flex items-center gap-2 mb-3">
          <button className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-white/5 rounded-lg text-gray-300 text-sm transition-colors">
            <span>{videoResolution}</span>
            <ChevronDown className="w-4 h-4" />
          </button>
          <button className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-white/5 rounded-lg text-gray-300 text-sm transition-colors">
            <span>{videoDuration}</span>
            <ChevronDown className="w-4 h-4" />
          </button>
          <button className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-white/5 rounded-lg text-gray-300 text-sm transition-colors">
            <span>{aspectRatio}</span>
            <ChevronDown className="w-4 h-4" />
          </button>
          <button className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-white/5 rounded-lg text-gray-300 text-sm transition-colors">
            <span>{videoCount}</span>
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
            <button className="w-12 h-12 rounded-xl flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-all">
              <Wand2 className="w-5 h-5" />
            </button>
            <button className="w-12 h-12 rounded-xl flex items-center justify-center bg-green-500/10 text-green-400">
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
            <h1 className="text-white font-semibold text-lg">视频生成</h1>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-lg text-sm text-gray-400 cursor-pointer hover:bg-white/10 transition-colors">
              <span>视频 2.6</span>
              <span className="px-1.5 py-0.5 bg-green-500/20 text-green-400 text-[10px] rounded">Audio</span>
              <ChevronDown className="w-4 h-4" />
            </div>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-1 px-4 py-3 border-b border-white/5 shrink-0 overflow-x-auto hide-scrollbar">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-3 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap",
                  activeTab === tab
                    ? "text-white"
                    : "text-gray-500 hover:text-gray-300"
                )}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Scrollable Content Area */}
          <div className="flex-1 overflow-y-auto min-h-0">
            {activeTab === '文生视频' && (
              <div className="px-4 py-4">
                {/* Prompt Input */}
                <div className="mb-4">
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder='用引号""标注角色说话/唱歌内容，例如：角色唱"看那远方的星星"（中英文效果最佳）。点击查看视频 2.6 功能使用手册学习更多prompts写作技巧。'
                    className="w-full h-40 p-4 bg-[#141414] border border-white/10 rounded-xl text-white text-sm placeholder:text-gray-500 resize-none focus:outline-none focus:border-green-500/50 transition-colors"
                  />
                  <div className="flex items-center justify-end gap-2 mt-2">
                    <button className="p-2 text-gray-400 hover:text-white transition-colors">
                      <Zap className="w-4 h-4" />
                    </button>
                    <span className="text-gray-600 text-xs">|</span>
                    <button className="flex items-center gap-1 px-2 py-1 text-gray-400 hover:text-white transition-colors text-xs">
                      <span className="font-medium">DeepSeek</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === '图生视频' && (
              <div className="px-4 py-4">
                {/* Frame Upload */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex-1">
                    <button className="w-full aspect-[4/3] bg-[#141414] border border-dashed border-white/20 rounded-xl flex flex-col items-center justify-center gap-2 text-gray-400 hover:border-green-500/50 hover:text-green-400 transition-colors">
                      <ImagePlus className="w-8 h-8" />
                      <span className="text-sm">添加首帧图</span>
                      <span className="text-xs text-gray-500">历史创作</span>
                    </button>
                  </div>
                  <div className="flex-1">
                    <button className="w-full aspect-[4/3] bg-[#141414] border border-dashed border-white/20 rounded-xl flex flex-col items-center justify-center gap-2 text-gray-400 hover:border-green-500/50 hover:text-green-400 transition-colors">
                      <ImagePlus className="w-8 h-8" />
                      <span className="text-sm">添加尾帧图</span>
                    </button>
                  </div>
                </div>
                <p className="text-gray-500 text-xs mb-4">音画同步暂不支持尾帧</p>

                {/* Prompt Input */}
                <div className="mb-4">
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder='用引号""标注角色说话/唱歌内容，并在说话主体后紧跟 @音色，以便更好绑定说话人和音色。例如：主持人 @温暖女声 说"看那远方的星星"。当前对中英文支持效果最佳。点击查看视频 2.6 功能使用手册学习更多prompts写作技巧。'
                    className="w-full h-32 p-4 bg-[#141414] border border-white/10 rounded-xl text-white text-sm placeholder:text-gray-500 resize-none focus:outline-none focus:border-green-500/50 transition-colors"
                  />
                </div>

                {/* Voice Selection */}
                <button className="flex items-center gap-2 px-4 py-2 bg-[#141414] rounded-lg text-gray-300 text-sm mb-4">
                  <Music className="w-4 h-4" />
                  <span>@选择音色</span>
                </button>
              </div>
            )}

            {activeTab === '多图参考' && (
              <div className="px-4 py-4">
                {/* Deprecation Notice */}
                <div className="p-4 bg-[#1a1a1a] rounded-xl mb-4">
                  <p className="text-gray-400 text-sm mb-2">
                    该入口即将下线，可前往CandyAiO1，使用全新多图参考和主体库
                  </p>
                  <button className="text-green-400 text-sm font-medium">
                    立即尝试
                  </button>
                </div>

                {/* Reference Images Upload */}
                <div className="mb-4">
                  <button className="w-full aspect-[4/3] bg-[#141414] border border-dashed border-white/20 rounded-xl flex flex-col items-center justify-center gap-2 text-gray-400 hover:border-green-500/50 hover:text-green-400 transition-colors mb-2">
                    <ImagePlus className="w-8 h-8" />
                    <span className="text-sm">添加1~4张参考图</span>
                    <span className="text-xs text-gray-500">历史创作</span>
                  </button>
                </div>

                {/* Prompt Input */}
                <div className="mb-4">
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="请描述你所上传的参考图中，主体的变化情况，或者不同主体之间的互动。你也可以查看使用指南来修改描述，以优化生成效果。"
                    className="w-full h-32 p-4 bg-[#141414] border border-white/10 rounded-xl text-white text-sm placeholder:text-gray-500 resize-none focus:outline-none focus:border-green-500/50 transition-colors"
                  />
                </div>
              </div>
            )}

            {activeTab === '动作控制' && (
              <div className="flex flex-col items-center justify-center py-20 text-gray-500">
                <Sliders className="w-16 h-16 mb-4 opacity-30" />
                <p className="text-lg">动作控制功能即将上线</p>
                <p className="text-sm mt-2">敬请期待</p>
              </div>
            )}

            {activeTab === '多模态编辑' && (
              <div className="flex flex-col items-center justify-center py-20 text-gray-500">
                <Type className="w-16 h-16 mb-4 opacity-30" />
                <p className="text-lg">多模态编辑功能即将上线</p>
                <p className="text-sm mt-2">敬请期待</p>
              </div>
            )}
          </div>

          {/* Fixed Bottom Controls */}
          <div className="px-4 py-4 border-t border-white/5 bg-[#0a0a0a] shrink-0">
            {/* Audio Sync Toggle (only for 文生视频) */}
            {activeTab === '文生视频' && (
              <div className="flex items-center justify-between p-3 bg-[#141414] rounded-xl mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-white text-sm">音画同步</span>
                  <Info className="w-4 h-4 text-gray-500" />
                </div>
                <button 
                  onClick={() => setAudioSync(!audioSync)}
                  className={cn(
                    "w-12 h-6 rounded-full transition-colors relative",
                    audioSync ? "bg-green-500" : "bg-gray-600"
                  )}
                >
                  <span className={cn(
                    "absolute top-1 w-4 h-4 rounded-full bg-white transition-all",
                    audioSync ? "left-7" : "left-1"
                  )} />
                </button>
              </div>
            )}

            {/* Parameter Selection */}
            <div className="flex items-center gap-2 mb-3">
              <button className="flex items-center gap-2 px-3 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-300 text-sm transition-colors">
                <span>{videoResolution}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              <button className="flex items-center gap-2 px-3 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-300 text-sm transition-colors">
                <span>{videoDuration}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              <button className="flex items-center gap-2 px-3 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-300 text-sm transition-colors">
                <span>{aspectRatio}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              <button className="flex items-center gap-2 px-3 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-300 text-sm transition-colors">
                <span>{videoCount}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            {/* Disclaimer */}
            <p className="text-gray-600 text-xs flex items-center gap-1 mb-3">
              <Info className="w-3 h-3" />
              内容由AI生成，禁止利用功能从事违法活动
            </p>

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
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-2 px-3 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-300 text-sm transition-colors">
                <FolderOpen className="w-4 h-4" />
                <span>资产管理</span>
              </button>
            </div>
          </div>

          {/* Content - Scrollable */}
          <div className="flex-1 overflow-y-auto p-4">
            {/* Current Generation */}
            <div className="mb-6">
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
                <span className="text-gray-400 text-sm">一个女孩在金字塔上。</span>
                <button className="p-1 text-gray-400 hover:text-white transition-colors">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
                {mockGeneratedVideos.map((video) => (
                  <div 
                    key={video.id} 
                    onClick={() => handleVideoClick(video)}
                    className="group relative aspect-[3/4] rounded-xl overflow-hidden bg-[#141414] cursor-pointer"
                  >
                    <img 
                      src={video.url} 
                      alt={video.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute top-2 left-2 px-2 py-0.5 bg-black/50 backdrop-blur-sm rounded text-[10px] text-white/80">
                      AI生成
                    </div>
                    {/* Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <Play className="w-6 h-6 text-white fill-white ml-1" />
                      </div>
                    </div>
                    {/* Duration */}
                    <div className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/50 backdrop-blur-sm rounded text-xs text-white">
                      {video.duration}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* History */}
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
                <span className="text-gray-400 text-sm">一个女孩在海边</span>
                <button className="p-1 text-gray-400 hover:text-white transition-colors">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
                {mockHistoryVideos.map((video) => (
                  <div 
                    key={video.id} 
                    onClick={() => handleVideoClick(video)}
                    className="group relative aspect-[3/4] rounded-xl overflow-hidden bg-[#141414] cursor-pointer"
                  >
                    <img 
                      src={video.url} 
                      alt={video.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute top-2 left-2 px-2 py-0.5 bg-black/50 backdrop-blur-sm rounded text-[10px] text-white/80">
                      AI生成
                    </div>
                    {/* Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <Play className="w-6 h-6 text-white fill-white ml-1" />
                      </div>
                    </div>
                    {/* Duration */}
                    <div className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/50 backdrop-blur-sm rounded text-xs text-white">
                      {video.duration}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
