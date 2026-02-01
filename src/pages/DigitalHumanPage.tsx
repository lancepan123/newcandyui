import { useState } from 'react';
import { 
  ArrowLeft, 
  Image as ImageIcon, 
  Video, 
  Sparkles,
  Wand2,
  Palette,
  ChevronDown,
  Upload,
  X,
  User,
  Info,
  Plus,
  ChevronRight,
  Menu,
  Baby,
  UserCircle,
  UserX
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface DigitalHuman {
  id: number;
  name: string;
  role: string;
  avatar: string;
}

const officialHumans: DigitalHuman[] = [
  { id: 1, name: '文慧', role: '知识科普', avatar: '/images/avatar_1.jpg' },
  { id: 2, name: '佳慧', role: '生活分享', avatar: '/images/avatar_2.jpg' },
  { id: 3, name: '玲美', role: '情感问答', avatar: '/images/avatar_3.jpg' },
  { id: 4, name: '晴依', role: '活动主持', avatar: '/images/avatar_4.jpg' },
  { id: 5, name: '燃锋', role: '电竞主播', avatar: '/images/avatar_5.jpg' },
  { id: 6, name: '明悦', role: '新闻主播', avatar: '/images/avatar_1.jpg' },
  { id: 7, name: '宇航', role: '节目主持', avatar: '/images/avatar_2.jpg' },
  { id: 8, name: '安然', role: '电台主播', avatar: '/images/avatar_3.jpg' },
  { id: 9, name: '小智', role: '企业服务', avatar: '/images/avatar_4.jpg' },
  { id: 10, name: '美娜', role: '老师', avatar: '/images/avatar_5.jpg' },
];

interface DigitalHumanPageProps {
  onBack: () => void;
}

export function DigitalHumanPage({ onBack }: DigitalHumanPageProps) {
  const [activeTab, setActiveTab] = useState('数字角色 2.0');
  const [showAvatarLibrary, setShowAvatarLibrary] = useState(false);
  const [showAIGenerate, setShowAIGenerate] = useState(false);
  const [avatarLibraryTab, setAvatarLibraryTab] = useState('官方形象');
  const [selectedHuman, setSelectedHuman] = useState<DigitalHuman | null>(null);
  const [voiceContent, setVoiceContent] = useState('');
  const [performance, setPerformance] = useState('');
  const [resolution] = useState('720P + 30FPS');
  const [count] = useState('1条');
  
  // AI Generate states
  const [gender, setGender] = useState('女');
  const [age, setAge] = useState('青年');
  const [skinTone, setSkinTone] = useState(0);
  const [aiPrompt, setAiPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState('9:16');

  const tabs = ['数字角色 2.0', '对口型'];
  const skinTones = ['#FFE4D6', '#F5D0A9', '#D4A574', '#8B5A3C'];
  const aspectRatios = ['9:16', '16:9', '3:4', '4:3', '1:1', '3:2', '2:3', '21:9'];

  // Mobile View
  const MobileView = () => (
    <div className="lg:hidden min-h-screen bg-black flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 border-b border-white/5">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="text-white">
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-lg">
            <span className="text-white text-sm">数字人</span>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </div>
        </div>
        <button className="flex items-center gap-1 text-gray-400 text-sm">
          <span>历史</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </header>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto pb-32">
        {/* Tabs */}
        <div className="flex items-center gap-6 px-4 py-4">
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
              {activeTab === tab && tab === '数字角色 2.0' && (
                <span className="ml-1 text-green-400">2.0</span>
              )}
              {activeTab === tab && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-white rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* Upload Section */}
        <div className="px-4 mb-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-gray-400 text-sm">上传清晰面部图</span>
            <button className="flex items-center gap-1 text-gray-400 text-sm">
              <Info className="w-4 h-4" />
              <span>使用指南</span>
            </button>
          </div>
          
          {/* Selected Avatar or Upload */}
          {selectedHuman ? (
            <div className="flex items-center gap-3 mb-4">
              <img 
                src={selectedHuman.avatar} 
                alt={selectedHuman.name}
                className="w-14 h-14 rounded-lg object-cover"
              />
              <div>
                <p className="text-white text-sm">{selectedHuman.name}</p>
                <p className="text-gray-500 text-xs">{selectedHuman.role}</p>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 rounded-lg bg-[#141414] flex items-center justify-center">
                <User className="w-6 h-6 text-gray-500" />
              </div>
              <span className="text-gray-400 text-sm">可通过以下方式快速获得形象</span>
            </div>
          )}
          
          {/* Action Buttons */}
          <div className="flex items-center gap-3 mb-4">
            <button 
              onClick={() => setShowAvatarLibrary(true)}
              className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#1a1a1a] rounded-xl text-white text-sm"
            >
              <User className="w-4 h-4" />
              形象库
            </button>
            <button 
              onClick={() => setShowAIGenerate(true)}
              className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#1a1a1a] rounded-xl text-white text-sm"
            >
              <Sparkles className="w-4 h-4" />
              AI生图
            </button>
          </div>
          
          {/* Upload Area */}
          <div className="aspect-[4/3] bg-[#141414] border border-dashed border-white/20 rounded-xl flex flex-col items-center justify-center gap-2 mb-4">
            <Upload className="w-8 h-8 text-gray-400" />
            <span className="text-gray-400 text-sm">上传图片</span>
            <span className="text-gray-500 text-xs underline">历史创作</span>
          </div>
        </div>

        {/* Voice Content */}
        <div className="px-4 mb-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-white text-sm">配音内容</span>
            <button className="flex items-center gap-1 text-gray-400 text-sm">
              <Upload className="w-4 h-4" />
              <span>上传音频</span>
            </button>
          </div>
          <textarea
            value={voiceContent}
            onChange={(e) => setVoiceContent(e.target.value)}
            placeholder="请输入你想让角色说话的内容"
            className="w-full h-32 p-4 bg-[#141414] border border-white/10 rounded-xl text-white text-sm placeholder:text-gray-500 resize-none focus:outline-none focus:border-green-500/50 transition-colors mb-3"
          />
          <p className="text-gray-500 text-xs mb-3">试听后可获取准确的说话时长</p>
          
          {/* Voice Selection */}
          <div className="flex items-center gap-2 p-3 bg-[#141414] rounded-xl">
            <img src="/images/avatar_1.jpg" alt="voice" className="w-8 h-8 rounded-full" />
            <span className="text-white text-sm">青春少女</span>
            <span className="text-gray-500 text-xs">语速1x</span>
            <span className="text-gray-500 text-xs">中性</span>
            <ChevronRight className="w-4 h-4 text-gray-500 ml-auto" />
          </div>
        </div>
      </div>

      {/* Fixed Bottom Controls */}
      <div className="fixed bottom-0 left-0 right-0 bg-black border-t border-white/5 px-4 py-3 z-50">
        <div className="flex items-center gap-3 mb-3">
          <button className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-white/5 rounded-lg text-gray-300 text-sm transition-colors">
            <span>{resolution}</span>
            <ChevronDown className="w-4 h-4" />
          </button>
          <button className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-white/5 rounded-lg text-gray-300 text-sm transition-colors">
            <span>{count}</span>
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
        <button className="w-full py-3 bg-[#2a2a2a] text-gray-400 font-semibold rounded-xl transition-colors">
          生成
        </button>
      </div>

      {/* Avatar Library Modal */}
      {showAvatarLibrary && (
        <div className="fixed inset-0 bg-black z-[100]">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
            <span className="text-white font-medium">形象库</span>
            <button onClick={() => setShowAvatarLibrary(false)}>
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
          
          {/* Tabs */}
          <div className="flex items-center gap-6 px-4 py-3 border-b border-white/5">
            <button 
              onClick={() => setAvatarLibraryTab('官方形象')}
              className={cn(
                "text-sm font-medium transition-all relative pb-2",
                avatarLibraryTab === '官方形象'
                  ? "text-white"
                  : "text-gray-500"
              )}
            >
              官方形象
              {avatarLibraryTab === '官方形象' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-white rounded-full" />
              )}
            </button>
            <button 
              onClick={() => setAvatarLibraryTab('我的形象')}
              className={cn(
                "text-sm font-medium transition-all relative pb-2",
                avatarLibraryTab === '我的形象'
                  ? "text-white"
                  : "text-gray-500"
              )}
            >
              我的形象
              {avatarLibraryTab === '我的形象' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-white rounded-full" />
              )}
            </button>
            <div className="flex-1" />
            <button className="flex items-center gap-1 text-gray-400 text-sm">
              <span>形象视图: 充满画面</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
          
          {/* Content */}
          <div className="p-4 overflow-y-auto h-[calc(100vh-120px)]">
            {avatarLibraryTab === '官方形象' && (
              <>
                <button className="px-4 py-2 bg-white/10 rounded-lg text-white text-sm mb-4">
                  全部
                </button>
                <div className="grid grid-cols-2 gap-3">
                  {officialHumans.map((human) => (
                    <button
                      key={human.id}
                      onClick={() => {
                        setSelectedHuman(human);
                        setShowAvatarLibrary(false);
                      }}
                      className="relative aspect-[3/4] rounded-xl overflow-hidden"
                    >
                      <img 
                        src={human.avatar} 
                        alt={human.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/80 to-transparent">
                        <p className="text-white text-sm font-medium">{human.name}</p>
                        <p className="text-gray-300 text-xs">{human.role}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </>
            )}
            {avatarLibraryTab === '我的形象' && (
              <button className="w-32 aspect-[3/4] bg-[#141414] border border-dashed border-white/20 rounded-xl flex flex-col items-center justify-center gap-2">
                <Plus className="w-6 h-6 text-gray-400" />
                <span className="text-gray-400 text-sm">创建我的形象</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* AI Generate Modal */}
      {showAIGenerate && (
        <div className="fixed inset-0 bg-black z-[100] overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
            <span className="text-white font-medium">AI生图</span>
            <button onClick={() => setShowAIGenerate(false)}>
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
          
          <div className="p-4">
            {/* Gender */}
            <div className="mb-4">
              <span className="text-gray-400 text-sm mb-2 block">性别:</span>
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setGender('女')}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-colors",
                    gender === '女' ? "bg-white/10 text-white" : "bg-[#141414] text-gray-400"
                  )}
                >
                  <User className="w-4 h-4" />
                  女
                </button>
                <button 
                  onClick={() => setGender('男')}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-colors",
                    gender === '男' ? "bg-white/10 text-white" : "bg-[#141414] text-gray-400"
                  )}
                >
                  <UserX className="w-4 h-4" />
                  男
                </button>
              </div>
            </div>
            
            {/* Age */}
            <div className="mb-4">
              <span className="text-gray-400 text-sm mb-2 block">年龄:</span>
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setAge('儿童')}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-colors",
                    age === '儿童' ? "bg-white/10 text-white" : "bg-[#141414] text-gray-400"
                  )}
                >
                  <Baby className="w-4 h-4" />
                  儿童
                </button>
                <button 
                  onClick={() => setAge('青年')}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-colors",
                    age === '青年' ? "bg-white/10 text-white" : "bg-[#141414] text-gray-400"
                  )}
                >
                  <UserCircle className="w-4 h-4" />
                  青年
                </button>
                <button 
                  onClick={() => setAge('老年')}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-colors",
                    age === '老年' ? "bg-white/10 text-white" : "bg-[#141414] text-gray-400"
                  )}
                >
                  <UserX className="w-4 h-4" />
                  老年
                </button>
              </div>
            </div>
            
            {/* Skin Tone */}
            <div className="mb-4">
              <span className="text-gray-400 text-sm mb-2 block">肤色:</span>
              <div className="flex items-center gap-3">
                {skinTones.map((tone, index) => (
                  <button
                    key={index}
                    onClick={() => setSkinTone(index)}
                    className={cn(
                      "w-16 h-10 rounded-lg border-2 transition-all",
                      skinTone === index ? "border-green-500" : "border-transparent"
                    )}
                    style={{ backgroundColor: tone }}
                  />
                ))}
              </div>
            </div>
            
            {/* Prompt */}
            <div className="mb-4">
              <textarea
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="请描述角色特征，如职业、发型、服饰、姿势、背景等"
                className="w-full h-24 p-4 bg-[#141414] border border-white/10 rounded-xl text-white text-sm placeholder:text-gray-500 resize-none focus:outline-none focus:border-green-500/50 transition-colors"
              />
            </div>
            
            {/* Recommendations */}
            <div className="flex items-center gap-2 mb-4 flex-wrap">
              <span className="text-gray-500 text-sm">推荐:</span>
              {['老师', '卡通角色', '智能客服', '节目女主持'].map((tag) => (
                <button
                  key={tag}
                  onClick={() => setAiPrompt(tag)}
                  className="px-3 py-1.5 bg-white/5 text-gray-300 text-xs rounded-full"
                >
                  {tag}
                </button>
              ))}
            </div>
            
            {/* Aspect Ratio */}
            <div className="mb-4">
              <span className="text-gray-400 text-sm mb-2 block">比例</span>
              <div className="flex items-center gap-2 flex-wrap">
                {aspectRatios.map((ratio) => (
                  <button
                    key={ratio}
                    onClick={() => setAspectRatio(ratio)}
                    className={cn(
                      "px-3 py-2 rounded-lg text-sm transition-colors",
                      aspectRatio === ratio ? "bg-white/10 text-white" : "bg-[#141414] text-gray-400"
                    )}
                  >
                    {ratio}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Generate Button */}
            <button className="w-full py-3 bg-[#2a2a2a] text-gray-400 font-semibold rounded-xl">
              生成
            </button>
          </div>
        </div>
      )}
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
            <button className="w-12 h-12 rounded-xl flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-all">
              <Video className="w-5 h-5" />
            </button>
            <button className="w-12 h-12 rounded-xl flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-all">
              <Palette className="w-5 h-5" />
            </button>
            <button className="w-12 h-12 rounded-xl flex items-center justify-center bg-green-500/10 text-green-400">
              <User className="w-5 h-5" />
            </button>
          </nav>
          <div className="flex flex-col items-center gap-2">
            <button className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-sm font-medium">
              U
            </button>
          </div>
        </aside>

        {/* Left Panel */}
        <div className="w-[420px] bg-[#0a0a0a] border-r border-white/5 flex flex-col shrink-0 h-screen">
          {/* Header */}
          <div className="flex items-center gap-4 px-4 py-3 border-b border-white/5 shrink-0">
            <button onClick={onBack} className="text-white hover:text-green-400 transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-white font-semibold text-lg">数字人 2.0</h1>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-6 px-4 py-3 border-b border-white/5 shrink-0">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "text-sm font-medium transition-all relative pb-2",
                  activeTab === tab
                    ? "text-white"
                    : "text-gray-500 hover:text-gray-300"
                )}
              >
                {tab}
                {tab === '数字角色 2.0' && activeTab === tab && (
                  <span className="ml-1 text-green-400">2.0</span>
                )}
                {activeTab === tab && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-white rounded-full" />
                )}
              </button>
            ))}
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto min-h-0 p-4">
            {/* Upload Section */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-gray-400 text-sm">上传清晰面部图</span>
                <button className="flex items-center gap-1 text-gray-400 text-sm hover:text-white transition-colors">
                  <Info className="w-4 h-4" />
                  <span>使用指南</span>
                </button>
              </div>
              
              {/* Selected Avatar */}
              {selectedHuman ? (
                <div className="flex items-center gap-3 mb-4">
                  <img 
                    src={selectedHuman.avatar} 
                    alt={selectedHuman.name}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div>
                    <p className="text-white font-medium">{selectedHuman.name}</p>
                    <p className="text-gray-500 text-sm">{selectedHuman.role}</p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-16 h-16 rounded-lg bg-[#141414] flex items-center justify-center">
                    <User className="w-8 h-8 text-gray-500" />
                  </div>
                  <span className="text-gray-400 text-sm">可通过以下方式快速获得形象</span>
                </div>
              )}
              
              {/* Action Buttons */}
              <div className="flex items-center gap-3 mb-4">
                <button 
                  onClick={() => setShowAvatarLibrary(true)}
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#1a1a1a] hover:bg-[#222] rounded-xl text-white text-sm transition-colors"
                >
                  <User className="w-4 h-4" />
                  形象库
                </button>
                <button 
                  onClick={() => setShowAIGenerate(true)}
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#1a1a1a] hover:bg-[#222] rounded-xl text-white text-sm transition-colors"
                >
                  <Sparkles className="w-4 h-4" />
                  AI生图
                </button>
              </div>
              
              {/* Preview Area */}
              <div className="aspect-[4/3] bg-[#141414] rounded-xl flex items-center justify-center mb-4 overflow-hidden">
                {selectedHuman ? (
                  <img 
                    src={selectedHuman.avatar} 
                    alt={selectedHuman.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2">
                    <Upload className="w-10 h-10 text-gray-500" />
                    <span className="text-gray-500 text-sm">上传图片</span>
                    <span className="text-gray-600 text-xs underline cursor-pointer">历史创作</span>
                  </div>
                )}
              </div>
            </div>

            {/* Voice Content */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-white text-sm">配音内容</span>
                <button className="flex items-center gap-1 text-gray-400 text-sm hover:text-white transition-colors">
                  <Upload className="w-4 h-4" />
                  <span>上传音频</span>
                </button>
              </div>
              <textarea
                value={voiceContent}
                onChange={(e) => setVoiceContent(e.target.value)}
                placeholder="请输入你想让角色说话的内容"
                className="w-full h-32 p-4 bg-[#141414] border border-white/10 rounded-xl text-white text-sm placeholder:text-gray-500 resize-none focus:outline-none focus:border-green-500/50 transition-colors mb-3"
              />
              <p className="text-gray-500 text-xs mb-3 flex items-center gap-1">
                <Info className="w-3 h-3" />
                试听后可获取准确的说话时长
              </p>
              
              {/* Voice Selection */}
              <div className="flex items-center gap-2 p-3 bg-[#141414] rounded-xl mb-4">
                <img src="/images/avatar_1.jpg" alt="voice" className="w-10 h-10 rounded-full" />
                <span className="text-white text-sm">青春少女</span>
                <span className="px-2 py-0.5 bg-white/5 text-gray-400 text-xs rounded">语速1x</span>
                <span className="px-2 py-0.5 bg-white/5 text-gray-400 text-xs rounded">中性</span>
                <ChevronRight className="w-4 h-4 text-gray-500 ml-auto" />
              </div>
            </div>

            {/* Performance */}
            <div className="mb-4">
              <span className="text-gray-400 text-sm mb-2 block">角色表现 (非必填)</span>
              <textarea
                value={performance}
                onChange={(e) => setPerformance(e.target.value)}
                placeholder="固定镜头位置，表情自然愉悦，微笑着自我介绍，手臂动作固定。"
                className="w-full h-24 p-4 bg-[#141414] border border-white/10 rounded-xl text-white text-sm placeholder:text-gray-500 resize-none focus:outline-none focus:border-green-500/50 transition-colors"
              />
            </div>

            {/* Disclaimer */}
            <p className="text-gray-600 text-xs flex items-center gap-1 mb-4">
              <Info className="w-3 h-3" />
              内容由AI生成，禁止利用功能从事违法活动
            </p>
          </div>

          {/* Fixed Bottom Controls */}
          <div className="px-4 py-4 border-t border-white/5 bg-[#0a0a0a] shrink-0">
            <div className="flex items-center gap-3 mb-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-300 text-sm transition-colors">
                <span>{resolution}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-300 text-sm transition-colors">
                <span>{count}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
            <button className="w-full py-3 bg-[#2a2a2a] text-gray-400 font-semibold rounded-xl transition-colors">
              生成
            </button>
          </div>
        </div>

        {/* Right Panel - Avatar Library */}
        {showAvatarLibrary && (
          <div className="flex-1 bg-black flex flex-col min-w-0 h-screen">
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 shrink-0">
              <span className="text-white font-medium">形象库</span>
              <button onClick={() => setShowAvatarLibrary(false)}>
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
            
            {/* Tabs */}
            <div className="flex items-center gap-6 px-4 py-3 border-b border-white/5 shrink-0">
              <button 
                onClick={() => setAvatarLibraryTab('官方形象')}
                className={cn(
                  "text-sm font-medium transition-all relative pb-2",
                  avatarLibraryTab === '官方形象'
                    ? "text-white"
                    : "text-gray-500"
                )}
              >
                官方形象
                {avatarLibraryTab === '官方形象' && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-white rounded-full" />
                )}
              </button>
              <button 
                onClick={() => setAvatarLibraryTab('我的形象')}
                className={cn(
                  "text-sm font-medium transition-all relative pb-2",
                  avatarLibraryTab === '我的形象'
                    ? "text-white"
                    : "text-gray-500"
                )}
              >
                我的形象
                {avatarLibraryTab === '我的形象' && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-white rounded-full" />
                )}
              </button>
              <div className="flex-1" />
              <button className="flex items-center gap-1 text-gray-400 text-sm">
                <span>形象视图: 充满画面</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
            
            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4">
              {avatarLibraryTab === '官方形象' && (
                <>
                  <button className="px-4 py-2 bg-white/10 rounded-lg text-white text-sm mb-4">
                    全部
                  </button>
                  <div className="grid grid-cols-4 xl:grid-cols-5 gap-4">
                    {officialHumans.map((human) => (
                      <button
                        key={human.id}
                        onClick={() => {
                          setSelectedHuman(human);
                          setShowAvatarLibrary(false);
                        }}
                        className="relative aspect-[3/4] rounded-xl overflow-hidden group"
                      >
                        <img 
                          src={human.avatar} 
                          alt={human.name}
                          className="w-full h-full object-cover transition-transform group-hover:scale-105"
                        />
                        <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/80 to-transparent">
                          <p className="text-white text-sm font-medium">{human.name}</p>
                          <p className="text-gray-300 text-xs">{human.role}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </>
              )}
              {avatarLibraryTab === '我的形象' && (
                <button className="w-40 aspect-[3/4] bg-[#141414] border border-dashed border-white/20 rounded-xl flex flex-col items-center justify-center gap-2 hover:border-green-500/50 transition-colors">
                  <Plus className="w-8 h-8 text-gray-400" />
                  <span className="text-gray-400 text-sm">创建我的形象</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* AI Generate Panel */}
        {showAIGenerate && (
          <div className="flex-1 bg-[#1a1a1a] flex flex-col min-w-0 h-screen">
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 shrink-0">
              <div className="flex items-center gap-2">
                <span className="text-white font-medium">AI生图</span>
                <Info className="w-4 h-4 text-gray-500" />
              </div>
              <button onClick={() => setShowAIGenerate(false)}>
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
            
            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4">
              {/* Gender */}
              <div className="mb-6">
                <span className="text-gray-400 text-sm mb-3 block">性别:</span>
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => setGender('女')}
                    className={cn(
                      "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-colors",
                      gender === '女' ? "bg-white/10 text-white" : "bg-[#141414] text-gray-400"
                    )}
                  >
                    <User className="w-4 h-4" />
                    女
                  </button>
                  <button 
                    onClick={() => setGender('男')}
                    className={cn(
                      "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-colors",
                      gender === '男' ? "bg-white/10 text-white" : "bg-[#141414] text-gray-400"
                    )}
                  >
                    <UserX className="w-4 h-4" />
                    男
                  </button>
                </div>
              </div>
              
              {/* Age */}
              <div className="mb-6">
                <span className="text-gray-400 text-sm mb-3 block">年龄:</span>
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => setAge('儿童')}
                    className={cn(
                      "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-colors",
                      age === '儿童' ? "bg-white/10 text-white" : "bg-[#141414] text-gray-400"
                    )}
                  >
                    <Baby className="w-4 h-4" />
                    儿童
                  </button>
                  <button 
                    onClick={() => setAge('青年')}
                    className={cn(
                      "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-colors",
                      age === '青年' ? "bg-white/10 text-white" : "bg-[#141414] text-gray-400"
                    )}
                  >
                    <UserCircle className="w-4 h-4" />
                    青年
                  </button>
                  <button 
                    onClick={() => setAge('老年')}
                    className={cn(
                      "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-colors",
                      age === '老年' ? "bg-white/10 text-white" : "bg-[#141414] text-gray-400"
                    )}
                  >
                    <UserX className="w-4 h-4" />
                    老年
                  </button>
                </div>
              </div>
              
              {/* Skin Tone */}
              <div className="mb-6">
                <span className="text-gray-400 text-sm mb-3 block">肤色:</span>
                <div className="flex items-center gap-4">
                  {skinTones.map((tone, index) => (
                    <button
                      key={index}
                      onClick={() => setSkinTone(index)}
                      className={cn(
                        "w-20 h-12 rounded-lg border-2 transition-all",
                        skinTone === index ? "border-green-500" : "border-transparent"
                      )}
                      style={{ backgroundColor: tone }}
                    />
                  ))}
                </div>
              </div>
              
              {/* Prompt */}
              <div className="mb-4">
                <textarea
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="请描述角色特征，如职业、发型、服饰、姿势、背景等"
                  className="w-full h-24 p-4 bg-[#141414] border border-white/10 rounded-xl text-white text-sm placeholder:text-gray-500 resize-none focus:outline-none focus:border-green-500/50 transition-colors"
                />
              </div>
              
              {/* Recommendations */}
              <div className="flex items-center gap-2 mb-6 flex-wrap">
                <span className="text-gray-500 text-sm">推荐:</span>
                {['老师', '卡通角色', '智能客服', '节目女主持'].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setAiPrompt(tag)}
                    className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-gray-300 text-sm rounded-full transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
              
              {/* Aspect Ratio */}
              <div className="mb-6">
                <span className="text-gray-400 text-sm mb-3 block">比例</span>
                <div className="flex items-center gap-2 flex-wrap">
                  {aspectRatios.map((ratio) => (
                    <button
                      key={ratio}
                      onClick={() => setAspectRatio(ratio)}
                      className={cn(
                        "px-4 py-2 rounded-lg text-sm transition-colors",
                        aspectRatio === ratio ? "bg-white/10 text-white" : "bg-[#141414] text-gray-400"
                      )}
                    >
                      {ratio}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Generate Button */}
              <button className="w-full py-3 bg-[#2a2a2a] text-gray-400 font-semibold rounded-xl">
                生成
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
