import React from 'react';
import { useApp } from '../context/AppContext';
import { getTranslation } from '../utils/i18n';
import { Shield, Award, Target, Heart, UserCheck, CheckCircle, Flame } from 'lucide-react';

export const ShortBrief: React.FC = () => {
  const { language } = useApp();
  const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

  return (
    <section className="py-16 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Shield className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Official BNCC Platoon Overview</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            {t('briefTitle')}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium">
            {t('briefSubtitle')}
          </p>
        </div>

        {/* Content Grid: History & Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Left Column: Brief Body */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
              
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <Flame className="w-5 h-5 text-amber-500" />
                <span>Knowledge & Discipline — জ্ঞান ও শৃঙ্খলা</span>
              </h3>

              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
                {t('briefBody1')}
              </p>

              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
                {t('briefBody2')}
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100 dark:border-slate-700/60">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                  <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>3 Ramna Regiment, 1 Battalion</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                  <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>Army, Navy & Air Cadre Units</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                  <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>National Parade Contingent</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                  <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>0.22 Rifle Marksmanship</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 3 Core Pillars */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
              {t('coreValues')}
            </h3>

            <div className="p-5 rounded-xl bg-white dark:bg-slate-800/80 border-l-4 border-emerald-600 dark:border-emerald-500 shadow-md border-y border-r border-slate-200 dark:border-slate-700">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 shrink-0">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                    {t('value1Title')}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                    {t('value1Desc')}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-white dark:bg-slate-800/80 border-l-4 border-amber-500 shadow-md border-y border-r border-slate-200 dark:border-slate-700">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-lg bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                    {t('value2Title')}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                    {t('value2Desc')}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-white dark:bg-slate-800/80 border-l-4 border-red-500 shadow-md border-y border-r border-slate-200 dark:border-slate-700">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-lg bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300 shrink-0">
                  <Heart className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                    {t('value3Title')}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                    {t('value3Desc')}
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Platoon Commander's Message Card */}
        <div className="p-8 sm:p-10 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 border border-emerald-800/60 shadow-2xl text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Shield className="w-64 h-64 text-emerald-400" />
          </div>

          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
            <div className="relative shrink-0">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border-4 border-emerald-500 shadow-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400"
                  alt="Platoon Commander"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 p-1.5 rounded-full bg-amber-500 text-slate-950 shadow-md">
                <UserCheck className="w-4 h-4" />
              </div>
            </div>

            <div className="space-y-3 text-center md:text-left">
              <div className="inline-block px-3 py-1 rounded-full bg-emerald-900/80 border border-emerald-600 text-emerald-300 text-xs font-bold uppercase tracking-wider">
                {t('commanderTitle')}
              </div>
              <p className="text-base sm:text-lg italic text-emerald-100 font-serif leading-relaxed max-w-3xl">
                {t('commanderQuote')}
              </p>
              <div>
                <h4 className="text-lg font-bold text-white">
                  {t('commanderName')}
                </h4>
                <p className="text-xs text-emerald-400 font-semibold">
                  {t('commanderRole')} — 3 Ramna Regiment, BNCC
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
