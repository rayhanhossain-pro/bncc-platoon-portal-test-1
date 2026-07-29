import React from 'react';
import { useApp } from '../context/AppContext';
import { getTranslation } from '../utils/i18n';
import { HeroCarousel } from '../components/HeroCarousel';
import { ShortBrief } from '../components/ShortBrief';
import { PhotoGallery } from '../components/PhotoGallery';
import { FAQSection } from '../components/FAQSection';
import { Bell, ArrowRight, ShieldCheck, Users, Award, Calendar, CheckCircle, FileSpreadsheet } from 'lucide-react';

export const LandingView: React.FC = () => {
  const { language, notices, cadets, events, alumni, setActiveTab } = useApp();
  const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

  const pinnedNotices = notices.filter(n => n.pinned).slice(0, 2);
  const validatedCadets = cadets.filter(c => c.validationStatus === 'Approved');

  return (
    <div className="space-y-0">
      
      {/* 1. Hero Carousel */}
      <HeroCarousel />

      {/* 2. Notice Alert Strip */}
      {pinnedNotices.length > 0 && (
        <div className="bg-amber-500 text-slate-950 py-3 px-4 shadow-inner border-y border-amber-600">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-bold">
            <div className="flex items-center gap-2 overflow-hidden">
              <span className="px-2 py-0.5 rounded bg-slate-950 text-amber-400 uppercase text-[10px] shrink-0">
                {t('urgentNotice')}
              </span>
              <p className="truncate">
                📢 {language === 'bn' ? pinnedNotices[0].titleBn : pinnedNotices[0].title}
              </p>
            </div>
            <button
              onClick={() => setActiveTab('notices')}
              className="flex items-center gap-1 hover:underline text-slate-950 shrink-0 uppercase tracking-wider text-[11px]"
            >
              <span>{t('viewAllNotices')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* 3. Short Brief & Platoon Commander Message */}
      <ShortBrief />

      {/* 4. Live Platoon Stats Bar */}
      <section className="py-12 bg-emerald-900 dark:bg-slate-950 text-white border-b border-emerald-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            
            <div className="p-6 rounded-2xl bg-emerald-950/60 dark:bg-slate-900 border border-emerald-700/50 shadow-lg">
              <div className="inline-flex p-3 rounded-full bg-amber-500/20 text-amber-400 mb-3">
                <Users className="w-8 h-8" />
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-white">
                {validatedCadets.length}
              </div>
              <p className="text-xs text-emerald-300 font-semibold uppercase tracking-wider mt-1">
                {t('statCadets')}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-emerald-950/60 dark:bg-slate-900 border border-emerald-700/50 shadow-lg">
              <div className="inline-flex p-3 rounded-full bg-emerald-500/20 text-emerald-400 mb-3">
                <Calendar className="w-8 h-8" />
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-white">
                {events.length + 12}
              </div>
              <p className="text-xs text-emerald-300 font-semibold uppercase tracking-wider mt-1">
                {t('statCamps')}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-emerald-950/60 dark:bg-slate-900 border border-emerald-700/50 shadow-lg">
              <div className="inline-flex p-3 rounded-full bg-amber-500/20 text-amber-400 mb-3">
                <Award className="w-8 h-8" />
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-white">
                {alumni.length + 45}
              </div>
              <p className="text-xs text-emerald-300 font-semibold uppercase tracking-wider mt-1">
                {t('statAlumni')}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-emerald-950/60 dark:bg-slate-900 border border-emerald-700/50 shadow-lg">
              <div className="inline-flex p-3 rounded-full bg-emerald-500/20 text-emerald-400 mb-3">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-white">
                08
              </div>
              <p className="text-xs text-emerald-300 font-semibold uppercase tracking-wider mt-1">
                {t('statAwards')}
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Photo Gallery */}
      <PhotoGallery />

      {/* 6. FAQ Section */}
      <FAQSection />

      {/* 7. Bottom Call to Action for Google Form Cadet Registration */}
      <section className="py-16 bg-slate-900 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="inline-block px-3 py-1 rounded-full bg-emerald-800/80 text-emerald-300 text-xs font-extrabold uppercase tracking-widest mb-4 border border-emerald-600">
            Enrolment & Membership
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-4">
            Ready to Serve Nation with Honor?
          </h2>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto mb-8">
            Complete your official cadet registration form now. Your data will be synced with our Google Sheets database and validated by Platoon Commander.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setActiveTab('register')}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white font-bold text-sm tracking-wide shadow-xl shadow-emerald-950 border border-emerald-400/50 transition-all hover:scale-105"
            >
              {t('navRegister')} (Google Form)
            </button>
            <button
              onClick={() => setActiveTab('directory')}
              className="px-8 py-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 font-bold text-sm border border-slate-700 transition-all"
            >
              {t('navCadets')}
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
