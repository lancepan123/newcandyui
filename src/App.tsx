import { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { MobileHeader } from '@/components/MobileHeader';
import { MobileBottomNav } from '@/components/MobileBottomNav';
import { HeroBanner } from '@/components/HeroBanner';
import { FeatureCards } from '@/components/FeatureCards';
import { ContentFilter } from '@/components/ContentFilter';
import { WorksGrid } from '@/components/WorksGrid';
import { WorkDetailPage } from '@/pages/WorkDetailPage';
import { ImageGeneratePage } from '@/pages/ImageGeneratePage';
import { VideoGeneratePage } from '@/pages/VideoGeneratePage';
import { DigitalHumanPage } from '@/pages/DigitalHumanPage';
import { LoginPage } from '@/pages/LoginPage';
import { AssetsPage } from '@/pages/AssetsPage';

export interface Work {
  id: number;
  image: string;
  title: string;
  author: string;
  avatar: string;
  likes: number;
  isVideo?: boolean;
  description?: string;
}

export const works: Work[] = [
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

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'detail' | 'imageGenerate' | 'videoGenerate' | 'digitalHuman' | 'assets'>('home');
  const [selectedWork, setSelectedWork] = useState<Work | null>(null);
  const [showLogin, setShowLogin] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleWorkClick = (work: Work) => {
    setSelectedWork(work);
    setCurrentPage('detail');
    window.scrollTo(0, 0);
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
    setSelectedWork(null);
    window.scrollTo(0, 0);
  };

  const handleImageGenerateClick = () => {
    setCurrentPage('imageGenerate');
    window.scrollTo(0, 0);
  };

  const handleVideoGenerateClick = () => {
    setCurrentPage('videoGenerate');
    window.scrollTo(0, 0);
  };

  const handleDigitalHumanClick = () => {
    setCurrentPage('digitalHuman');
    window.scrollTo(0, 0);
  };

  const handleAssetsClick = () => {
    setCurrentPage('assets');
    window.scrollTo(0, 0);
  };

  const handlePrevWork = () => {
    if (!selectedWork) return;
    const currentIndex = works.findIndex(w => w.id === selectedWork.id);
    if (currentIndex > 0) {
      setSelectedWork(works[currentIndex - 1]);
    }
  };

  const handleNextWork = () => {
    if (!selectedWork) return;
    const currentIndex = works.findIndex(w => w.id === selectedWork.id);
    if (currentIndex < works.length - 1) {
      setSelectedWork(works[currentIndex + 1]);
    }
  };

  const currentIndex = selectedWork ? works.findIndex(w => w.id === selectedWork.id) : -1;

  // Image Generate Page
  if (currentPage === 'imageGenerate') {
    return <ImageGeneratePage onBack={handleBackToHome} onWorkClick={handleWorkClick} />;
  }

  // Video Generate Page
  if (currentPage === 'videoGenerate') {
    return <VideoGeneratePage onBack={handleBackToHome} onWorkClick={handleWorkClick} />;
  }

  // Digital Human Page
  if (currentPage === 'digitalHuman') {
    return <DigitalHumanPage onBack={handleBackToHome} />;
  }

  // Assets Page
  if (currentPage === 'assets') {
    return (
      <AssetsPage 
        onBack={handleBackToHome} 
        onHomeClick={handleBackToHome}
        onProfileClick={() => setShowLogin(true)}
      />
    );
  }

  // Login Page
  if (showLogin) {
    return (
      <LoginPage
        onClose={() => setShowLogin(false)}
        onLogin={() => {
          setIsLoggedIn(true);
          setShowLogin(false);
        }}
      />
    );
  }

  // Work Detail Page
  if (currentPage === 'detail' && selectedWork) {
    return (
      <WorkDetailPage
        work={selectedWork}
        onBack={handleBackToHome}
        onPrev={handlePrevWork}
        onNext={handleNextWork}
        hasPrev={currentIndex > 0}
        hasNext={currentIndex < works.length - 1}
      />
    );
  }

  // Home Page
  return (
    <div className="min-h-screen bg-black">
      {/* Desktop Sidebar */}
      <Sidebar 
        onLoginClick={() => setShowLogin(true)} 
        isLoggedIn={isLoggedIn}
        onImageGenerateClick={handleImageGenerateClick}
        onVideoGenerateClick={handleVideoGenerateClick}
        onAssetsClick={handleAssetsClick}
      />
      
      {/* Mobile Header */}
      <MobileHeader onLoginClick={() => setShowLogin(true)} isLoggedIn={isLoggedIn} />
      
      {/* Main Content */}
      <main className="lg:ml-[72px] min-h-screen">
        {/* Desktop Layout */}
        <div className="hidden lg:block max-w-[1600px] mx-auto px-6 py-6 space-y-6">
          <HeroBanner />
          <FeatureCards onImageGenerateClick={handleImageGenerateClick} onVideoGenerateClick={handleVideoGenerateClick} onDigitalHumanClick={handleDigitalHumanClick} />
          <ContentFilter />
          <WorksGrid onWorkClick={handleWorkClick} />
        </div>
        
        {/* Mobile Layout */}
        <div className="lg:hidden space-y-4 pb-20 w-full overflow-x-hidden">
          <HeroBanner />
          <FeatureCards onImageGenerateClick={handleImageGenerateClick} onVideoGenerateClick={handleVideoGenerateClick} onDigitalHumanClick={handleDigitalHumanClick} />
          <ContentFilter />
          <WorksGrid onWorkClick={handleWorkClick} />
        </div>
      </main>
      
      {/* Mobile Bottom Navigation */}
      <MobileBottomNav 
        activeTab="home"
        onHomeClick={handleBackToHome}
        onAssetsClick={handleAssetsClick}
        onProfileClick={() => setShowLogin(true)}
      />
    </div>
  );
}

export default App;
