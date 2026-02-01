import { useState } from 'react';
import { X, ChevronDown, QrCode } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LoginPageProps {
  onClose: () => void;
  onLogin: () => void;
}

export function LoginPage({ onClose, onLogin }: LoginPageProps) {
  const [activeTab, setActiveTab] = useState<'phone' | 'qr'>('phone');
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [countdown, setCountdown] = useState(0);
  const [countryCode, setCountryCode] = useState('+86');
  const [showCountrySelect, setShowCountrySelect] = useState(false);

  const countryCodes = [
    { code: '+86', name: '中国' },
    { code: '+852', name: '中国香港' },
    { code: '+853', name: '中国澳门' },
    { code: '+886', name: '中国台湾' },
    { code: '+1', name: '美国' },
    { code: '+81', name: '日本' },
    { code: '+82', name: '韩国' },
  ];

  const handleGetCode = () => {
    if (!phone || countdown > 0) return;
    setCountdown(60);
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleLogin = () => {
    if (phone && code) {
      onLogin();
    }
  };

  const isFormValid = phone.length >= 11 && code.length >= 4;

  return (
    <div className="fixed inset-0 bg-black z-[200] flex">
      {/* Left Side - Background Image */}
      <div className="hidden lg:block w-1/2 relative">
        <img
          src="/images/login_bg.jpg"
          alt="AI Generated"
          className="w-full h-full object-cover"
        />
        {/* Author Info */}
        <div className="absolute bottom-6 left-6 text-white/80 text-sm">
          <p>CandyAi创作者 @汗青 AI.TALK</p>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 bg-black flex flex-col relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Login Content */}
        <div className="flex-1 flex flex-col items-center justify-center px-8 lg:px-16">
          {/* Title */}
          <h1 className="text-3xl lg:text-4xl font-bold text-white mb-12">
            欢迎登录
          </h1>

          {/* Tabs */}
          <div className="flex items-center gap-8 mb-8">
            <button
              onClick={() => setActiveTab('phone')}
              className={cn(
                "text-base font-medium transition-all relative pb-2",
                activeTab === 'phone'
                  ? "text-white"
                  : "text-gray-500 hover:text-gray-300"
              )}
            >
              手机登录
              {activeTab === 'phone' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-white rounded-full" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('qr')}
              className={cn(
                "text-base font-medium transition-all relative pb-2",
                activeTab === 'qr'
                  ? "text-white"
                  : "text-gray-500 hover:text-gray-300"
              )}
            >
              扫码登录
              {activeTab === 'qr' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-white rounded-full" />
              )}
            </button>
          </div>

          {/* Phone Login Form */}
          {activeTab === 'phone' && (
            <div className="w-full max-w-md space-y-4">
              {/* Phone Input */}
              <div className="relative">
                <div className="flex items-center bg-[#141414] border border-white/10 rounded-xl px-4 py-4">
                  {/* Country Code Selector */}
                  <button
                    onClick={() => setShowCountrySelect(!showCountrySelect)}
                    className="flex items-center gap-1 text-white pr-3 border-r border-white/20"
                  >
                    <span className="text-sm">{countryCode}</span>
                    <ChevronDown className="w-4 h-4 text-gray-500" />
                  </button>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 11))}
                    placeholder="请输入手机号"
                    className="flex-1 bg-transparent text-white text-sm placeholder:text-gray-500 outline-none ml-3"
                  />
                </div>

                {/* Country Code Dropdown */}
                {showCountrySelect && (
                  <div className="absolute top-full left-0 mt-2 w-48 bg-[#1a1a1a] border border-white/10 rounded-xl overflow-hidden z-20">
                    {countryCodes.map((item) => (
                      <button
                        key={item.code}
                        onClick={() => {
                          setCountryCode(item.code);
                          setShowCountrySelect(false);
                        }}
                        className="w-full flex items-center justify-between px-4 py-3 text-white text-sm hover:bg-white/5 transition-colors"
                      >
                        <span>{item.name}</span>
                        <span className="text-gray-500">{item.code}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Code Input */}
              <div className="flex items-center bg-[#141414] border border-white/10 rounded-xl px-4 py-4">
                <input
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="请输入验证码"
                  className="flex-1 bg-transparent text-white text-sm placeholder:text-gray-500 outline-none"
                />
                <button
                  onClick={handleGetCode}
                  disabled={countdown > 0 || phone.length < 11}
                  className={cn(
                    "text-sm font-medium transition-colors whitespace-nowrap",
                    countdown > 0 || phone.length < 11
                      ? "text-gray-500 cursor-not-allowed"
                      : "text-green-400 hover:text-green-300"
                  )}
                >
                  {countdown > 0 ? `${countdown}s` : '获取验证码'}
                </button>
              </div>

              {/* Agreement */}
              <p className="text-sm text-gray-500 text-center">
                登录即代表同意
                <a href="#" className="text-green-400 hover:underline mx-1">
                  《用户协议》
                </a>
                和
                <a href="#" className="text-green-400 hover:underline mx-1">
                  《隐私政策》
                </a>
              </p>

              {/* Login Button */}
              <button
                onClick={handleLogin}
                disabled={!isFormValid}
                className={cn(
                  "w-full py-4 rounded-xl text-base font-semibold transition-all",
                  isFormValid
                    ? "bg-green-500 text-black hover:bg-green-400"
                    : "bg-[#2a2a2a] text-gray-500 cursor-not-allowed"
                )}
              >
                立即创作
              </button>
            </div>
          )}

          {/* QR Code Login */}
          {activeTab === 'qr' && (
            <div className="flex flex-col items-center">
              <div className="w-48 h-48 bg-white rounded-xl flex items-center justify-center mb-6">
                <QrCode className="w-32 h-32 text-black" />
              </div>
              <p className="text-gray-400 text-sm text-center">
                请使用CandyAi App扫码登录
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Background (only on small screens) */}
      <div className="lg:hidden absolute inset-0 -z-10">
        <img
          src="/images/login_bg.jpg"
          alt="AI Generated"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-black/80" />
      </div>
    </div>
  );
}
