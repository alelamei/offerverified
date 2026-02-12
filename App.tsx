
import React, { useState, useEffect } from 'react';
import { AdContent, AppMode, VideoGenerationState } from './types';
import { GeminiService } from './services/gemini';
import AdMotionPreview from './components/AdMotionPreview';

const INITIAL_CONTENT: AdContent = {
  companyName: "مؤسسة العالمي للتسويق والتطوير",
  offerTitle: "عرض توثيق شامل بمناسبة شهر رمضان",
  services: [
    "رقم واتساب بالعلامة الزرقاء",
    "قناة واتساب بالعلامة الزرقاء",
    "صفحة فيسبوك بالعلامة الزرقاء",
    "حساب إنستجرام بالعلامة الزرقاء"
  ],
  oldPrice: "450 ريال سعودي",
  newPrice: "250 ريال فقط",
  renewalPrice: "60 ريال",
  benefits: [
    "المصداقية: ثقة فورية للعملاء",
    "الظهور: الأولوية في البحث والاقتراحات",
    "الحماية: الأمان من الانتحال والسرقة"
  ]
};

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>(AppMode.PREVIEW);
  const [hasApiKey, setHasApiKey] = useState(false);
  const [videoState, setVideoState] = useState<VideoGenerationState>({ status: 'idle' });

  useEffect(() => {
    checkKey();
  }, []);

  const checkKey = async () => {
    const selected = await GeminiService.hasKey();
    setHasApiKey(selected);
  };

  const handleSelectKey = async () => {
    await GeminiService.openKeySelector();
    setHasApiKey(true);
  };

  const handleGenerateVideo = async () => {
    if (!hasApiKey) {
      await handleSelectKey();
    }

    setVideoState({ status: 'generating', message: 'جاري إنشاء فيديو موشن جرافيك احترافي... قد يستغرق ذلك دقيقة' });
    
    const prompt = `
      Professional high-end motion graphics advertisement video for a marketing agency called "Al-Alami Foundation".
      The theme is Ramadan (elegant crescent moons, lanterns, gold and dark blue palette).
      Visual elements: A 3D blue checkmark floating majestically. 
      Logos of WhatsApp, Facebook, and Instagram appearing with smooth animations.
      Text on screen: "Ramadan Offer", "Verified Badge", "Special Price 250 SAR".
      Style: Modern, cinematic lighting, 4k resolution, high contrast, gold accents.
    `;

    try {
      const url = await GeminiService.generateAdVideo(prompt);
      setVideoState({ status: 'completed', videoUrl: url });
    } catch (err: any) {
      if (err.message?.includes("Requested entity was not found")) {
        setHasApiKey(false);
        setVideoState({ status: 'error', message: 'انتهت صلاحية المفتاح أو لم يتم العثور عليه. يرجى إعادة الاختيار.' });
      } else {
        setVideoState({ status: 'error', message: 'فشل إنشاء الفيديو. يرجى المحاولة مرة أخرى.' });
      }
    }
  };

  return (
    <div className="min-h-screen ramadan-gradient p-4 md:p-8 flex flex-col items-center">
      {/* Header */}
      <header className="text-center mb-10 w-full max-w-4xl">
        <div className="inline-block px-4 py-1 bg-blue-900/40 border border-blue-400/30 rounded-full text-blue-300 text-sm mb-4">
          🌙 عرض خاص بمناسبة شهر رمضان المبارك
        </div>
        <h1 className="text-4xl md:text-5xl font-black mb-4 gold-text leading-tight">
          مؤسسة العالمي للتسويق والتطوير
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          حول حضورك الرقمي إلى علامة تجارية موثوقة مع توثيق شامل لجميع منصاتك بخطوات احترافية.
        </p>
      </header>

      {/* Main Container */}
      <main className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Form/Info */}
        <div className="lg:col-span-5 space-y-6">
          <section className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl backdrop-blur-md">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span className="text-blue-500">🔥</span> تفاصيل العرض
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-slate-800/40 rounded-lg">
                <span className="text-slate-400">السعر السابق</span>
                <span className="line-through text-red-400 font-bold">{INITIAL_CONTENT.oldPrice}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                <span className="text-yellow-500 font-bold">السعر الحالي</span>
                <span className="text-2xl font-black text-yellow-400">{INITIAL_CONTENT.newPrice}</span>
              </div>
              <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg text-center">
                <p className="text-sm text-blue-300">التجديد الشهري لكامل الحسابات بـ 60 ريال فقط!</p>
              </div>
            </div>
          </section>

          <section className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl backdrop-blur-md">
            <h2 className="text-xl font-bold mb-4">الخدمات المشمولة</h2>
            <ul className="space-y-2">
              {INITIAL_CONTENT.services.map((s, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="text-green-500 text-lg">✅</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="flex flex-col gap-3">
            <button 
              onClick={() => setMode(AppMode.PREVIEW)}
              className={`w-full py-3 rounded-xl font-bold transition-all ${mode === AppMode.PREVIEW ? 'bg-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.4)]' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
            >
              عرض المعاينة المتحركة
            </button>
            <button 
              onClick={() => {
                setMode(AppMode.GENERATOR);
                if (videoState.status === 'idle') handleGenerateVideo();
              }}
              className={`w-full py-3 rounded-xl font-bold transition-all ${mode === AppMode.GENERATOR ? 'bg-purple-600 text-white shadow-[0_0_20px_rgba(147,51,234,0.4)]' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
            >
              توليد فيديو فيديو موشن احترافي (AI)
            </button>
          </div>
        </div>

        {/* Right Column: Video/Preview Area */}
        <div className="lg:col-span-7 sticky top-8">
          {mode === AppMode.PREVIEW ? (
            <div className="space-y-4">
              <AdMotionPreview content={INITIAL_CONTENT} />
              <p className="text-sm text-center text-slate-500 italic">هذه معاينة حية للتأثيرات الحركية المقترحة للإعلان</p>
            </div>
          ) : (
            <div className="bg-slate-900 border border-purple-500/30 rounded-2xl p-4 aspect-video flex flex-col items-center justify-center relative overflow-hidden">
              {videoState.status === 'generating' && (
                <div className="text-center z-10">
                  <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                  <p className="text-purple-300 font-medium animate-pulse">{videoState.message}</p>
                </div>
              )}

              {videoState.status === 'idle' && !hasApiKey && (
                <div className="text-center">
                  <div className="text-6xl mb-4">🎥</div>
                  <p className="mb-6 text-slate-300">يتطلب إنشاء الفيديو الحقيقي باستخدام Veo اختيار مفتاح API مفعل للخدمات المدفوعة</p>
                  <button 
                    onClick={handleSelectKey}
                    className="bg-purple-600 hover:bg-purple-500 text-white px-8 py-3 rounded-xl font-bold transition-transform hover:scale-105"
                  >
                    اختيار مفتاح API للبدء
                  </button>
                  <p className="mt-4 text-xs text-slate-500">
                    يمكنك معرفة المزيد عن 
                    <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" className="underline mx-1">إعداد الفواتير هنا</a>
                  </p>
                </div>
              )}

              {videoState.status === 'completed' && videoState.videoUrl && (
                <div className="w-full h-full relative group">
                  <video 
                    src={videoState.videoUrl} 
                    className="w-full h-full object-cover rounded-lg"
                    controls 
                    autoPlay 
                    loop
                  />
                  <div className="absolute top-4 left-4 bg-green-600 text-white text-xs px-2 py-1 rounded">تم الإنشاء بنجاح</div>
                  <button 
                    onClick={handleGenerateVideo}
                    className="absolute bottom-4 right-4 bg-purple-600/80 hover:bg-purple-600 text-white px-4 py-2 rounded-lg text-sm opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    توليد نسخة أخرى 🔄
                  </button>
                </div>
              )}

              {videoState.status === 'error' && (
                <div className="text-center text-red-400 p-8">
                  <div className="text-5xl mb-4">⚠️</div>
                  <p className="mb-4">{videoState.message}</p>
                  <button 
                    onClick={handleGenerateVideo}
                    className="bg-slate-800 hover:bg-slate-700 px-6 py-2 rounded-lg"
                  >
                    إعادة المحاولة
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Contact Info Card */}
          <div className="mt-8 bg-green-900/20 border border-green-500/30 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="text-green-400 font-bold text-xl mb-1">جاهز للتوثيق؟</h4>
              <p className="text-slate-400">تواصل مع مؤسسة العالمي الآن للحصول على العرض</p>
            </div>
            <a 
              href="https://wa.me/yournumber" 
              className="bg-green-600 hover:bg-green-500 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 transition-all hover:translate-y-[-2px] shadow-lg"
            >
              <span>واتساب الاستفسارات</span>
              <span className="text-xl">🪀</span>
            </a>
          </div>
        </div>
      </main>

      {/* Footer Decoration */}
      <footer className="mt-20 text-slate-500 text-center pb-8 border-t border-slate-800 pt-8 w-full max-w-4xl">
        <p className="mb-2">© 2024 مؤسسة العالمي للتسويق والتطوير - جميع الحقوق محفوظة</p>
        <div className="flex justify-center gap-4 text-sm">
          <span>المصداقية</span> • <span>الظهور</span> • <span>الحماية</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
