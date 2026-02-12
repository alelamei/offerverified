
import React, { useState, useEffect } from 'react';
import { AdContent } from '../types';

interface Props {
  content: AdContent;
}

const AdMotionPreview: React.FC<Props> = ({ content }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 5);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const renderStep = () => {
    switch (step) {
      case 0: // Intro
        return (
          <div className="flex flex-col items-center justify-center h-full animate-in fade-in zoom-in duration-1000">
            <div className="text-6xl mb-4">🌙</div>
            <h1 className="text-4xl md:text-6xl font-black text-center gold-text mb-4">
              {content.offerTitle}
            </h1>
            <p className="text-xl text-blue-200 animate-pulse">مؤسسة العالمي للتسويق والتطوير</p>
          </div>
        );
      case 1: // Services
        return (
          <div className="flex flex-col items-center justify-center h-full space-y-6">
            <h2 className="text-3xl font-bold mb-4 text-white">باقة التوثيق الشاملة ✅</h2>
            <div className="grid grid-cols-2 gap-4 w-full px-8">
              {content.services.map((s, i) => (
                <div key={i} className="bg-slate-800/50 p-4 rounded-xl border border-blue-500/30 flex items-center space-x-3 space-x-reverse transform transition-all hover:scale-105 duration-300">
                  <span className="text-2xl">✔️</span>
                  <span className="text-lg font-semibold">{s}</span>
                </div>
              ))}
            </div>
          </div>
        );
      case 2: // Price Strike
        return (
          <div className="flex flex-col items-center justify-center h-full animate-in slide-in-from-bottom duration-700">
            <p className="text-2xl text-red-400 line-through mb-2">السابق: {content.oldPrice}</p>
            <div className="bg-yellow-500 text-slate-900 px-8 py-4 rounded-full text-5xl font-black shadow-[0_0_30px_rgba(234,179,8,0.5)]">
              {content.newPrice}
            </div>
            <p className="mt-4 text-xl text-yellow-200">فقط لأول شهر!</p>
          </div>
        );
      case 3: // Renewal
        return (
          <div className="flex flex-col items-center justify-center h-full text-center px-10">
            <div className="text-5xl mb-6">💎</div>
            <h3 className="text-3xl font-bold text-blue-300 mb-4">تجديد استثنائي</h3>
            <p className="text-4xl font-bold">كل الحسابات مع بعض بـ <span className="text-green-400">{content.renewalPrice}</span> شهرياً</p>
          </div>
        );
      case 4: // Benefits & CTA
        return (
          <div className="flex flex-col items-center justify-center h-full space-y-6">
            <h3 className="text-2xl font-bold gold-text">لماذا تختار العالمي؟</h3>
            <div className="space-y-3">
              {content.benefits.map((b, i) => (
                <div key={i} className="flex items-center space-x-2 space-x-reverse text-lg">
                  <span className="text-blue-400">✦</span>
                  <span>{b}</span>
                </div>
              ))}
            </div>
            <button className="mt-8 bg-green-600 hover:bg-green-500 text-white px-10 py-4 rounded-lg font-bold text-2xl shadow-lg glow-button transition-all">
              احجز الآن عبر الواتساب 🚀
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="relative w-full aspect-video md:aspect-[16/9] bg-slate-950 rounded-2xl overflow-hidden border-4 border-slate-800 shadow-2xl">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-10 right-10 w-64 h-64 bg-blue-500 rounded-full blur-[100px]" />
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-purple-500 rounded-full blur-[100px]" />
      </div>
      
      {/* Progress Bar */}
      <div className="absolute top-0 left-0 h-1 bg-blue-500 transition-all duration-[4000ms] ease-linear" style={{ width: `${(step + 1) * 20}%` }} />

      <div className="relative h-full w-full">
        {renderStep()}
      </div>

      {/* Footer Branding */}
      <div className="absolute bottom-4 right-4 text-sm opacity-50">
        مؤسسة العالمي للتسويق والتطوير © 2024
      </div>
    </div>
  );
};

export default AdMotionPreview;
