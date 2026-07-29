import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { getTranslation } from '../utils/i18n';
import { ChevronLeft, ChevronRight, Shield, UserPlus, Users, Award, Flag } from 'lucide-react';

export const HeroCarousel: React.FC = () => {
  const { language, setActiveTab } = useApp();
  const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

  const slides = [
    {
      id: 1,
      image: "/src/assets/images/bncc_hero_parade_1785335762158.jpg",
      title: language === 'bn' ? "স্মার্ট কুচকাওয়াজ ও ড্রিল শ্রেষ্ঠত্ব" : "Smart Ceremonial Drill & Parade Excellence",
      subtitle: language === 'bn' ? "জাতীয় প্যারেড গ্রাউন্ডে শৃঙ্খলার সাথে কুচকাওয়াজ প্রদর্শন" : "Precision marching and military discipline at the National Parade Ground.",
      badge: language === 'bn' ? "বিজয় দিবস প্যারেড" : "National Day Parade"
    },
    {
      id: 2,
      image: "/src/assets/images/bncc_camp_training_1785335776254.jpg",
      title: language === 'bn' ? "কঠিন সামরিক ক্যাম্প ও কৌশলগত প্রশিক্ষণ" : "Rigor Military Camps & Tactical Training",
      subtitle: language === 'bn' ? "বাইজিপি, ফাইরিং ক্যাডার ও ম্যাপ রিডিং এক্সারসাইজে ক্যাডেটদের অংশগ্রহণ" : "Target shooting, section attack simulation, and wilderness obstacle courses.",
      badge: language === 'bn' ? "বার্ষিক ক্যাম্প (CATC)" : "Annual Training Camp"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=1600",
      title: language === 'bn' ? "জাতীয় দুর্যোগে মানবিক সেবা ও ত্রাণ বিতরণ" : "Disaster Relief & Voluntary Humanitarian Service",
      subtitle: language === 'bn' ? "বন্যা ও জরুরি অবস্থায় সর্বাগ্রে জনগণের পাশে বিএনসিসি ক্যাডেটবৃন্দ" : "First responders in national emergencies, flood rescue, and blood donation drives.",
      badge: language === 'bn' ? "স্বেচ্ছাসেবী সেবা" : "Humanitarian Mission"
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="relative w-full h-[520px] sm:h-[600px] overflow-hidden bg-slate-950">
      
      {/* Slide Images */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover brightness-50 contrast-110 scale-105 transition-transform duration-10000"
            referrerPolicy="no-referrer"
          />
          {/* Overlay Gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-slate-900/60" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-transparent to-slate-950/40" />
        </div>
      ))}

      {/* Floating Content Banner */}
      <div className="relative z-20 max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-center text-white">
        
        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-900/90 border border-emerald-500/80 text-emerald-300 text-xs font-extrabold uppercase tracking-widest w-fit mb-4 shadow-lg backdrop-blur-md">
          <Flag className="w-3.5 h-3.5 text-amber-400" />
          <span>{slides[currentSlide].badge}</span>
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white max-w-4xl leading-tight mb-4 drop-shadow-2xl">
          {slides[currentSlide].title}
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg text-slate-200 max-w-2xl font-medium mb-8 leading-relaxed drop-shadow-md">
          {slides[currentSlide].subtitle}
        </p>

        {/* Action CTAs */}
        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={() => setActiveTab('register')}
            className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 via-emerald-700 to-emerald-800 hover:from-emerald-500 hover:to-emerald-700 text-white font-bold text-sm tracking-wide shadow-xl shadow-emerald-950/80 border border-emerald-400/50 hover:scale-105 transition-all"
          >
            <UserPlus className="w-5 h-5 text-amber-300" />
            <span>{t('heroJoinBtn')}</span>
          </button>

          <button
            onClick={() => setActiveTab('directory')}
            className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-100 font-bold text-sm border border-slate-700/80 shadow-lg backdrop-blur-md hover:border-amber-400/50 transition-all"
          >
            <Users className="w-5 h-5 text-amber-400" />
            <span>{t('heroExploreBtn')}</span>
          </button>
        </div>

      </div>

      {/* Carousel Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-slate-900/80 hover:bg-emerald-800 text-white border border-slate-700 backdrop-blur-md shadow-xl transition-all"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-slate-900/80 hover:bg-emerald-800 text-white border border-slate-700 backdrop-blur-md shadow-xl transition-all"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Indicator Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={`h-2.5 rounded-full transition-all ${
              i === currentSlide ? 'w-8 bg-amber-400' : 'w-2.5 bg-slate-600 hover:bg-slate-400'
            }`}
          />
        ))}
      </div>

    </div>
  );
};
