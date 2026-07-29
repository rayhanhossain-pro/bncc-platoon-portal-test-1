import React from 'react';
import { useApp } from '../context/AppContext';
import { getTranslation } from '../utils/i18n';
import { Shield, MapPin, Phone, Mail, ExternalLink, Heart, CheckCircle2 } from 'lucide-react';

export const Footer: React.FC = () => {
  const { language, setActiveTab, sheetsConfig } = useApp();
  const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          
          {/* Col 1: Brand & Motto */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-800 flex items-center justify-center border border-emerald-500 shadow-md">
                <Shield className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <h3 className="font-bold text-white text-base">{t('appName')}</h3>
                <p className="text-xs text-emerald-400 font-semibold">{t('motto')}</p>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {t('heroSubtitle')}
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-emerald-800/60 text-xs text-emerald-300 font-medium">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Google Sheets Backend Sync Active</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-emerald-500 pl-2">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setActiveTab('landing')} className="hover:text-amber-400 transition-colors">
                  {t('navHome')}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('directory')} className="hover:text-amber-400 transition-colors">
                  {t('navCadets')}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('register')} className="hover:text-amber-400 transition-colors">
                  {t('navRegister')} (Google Form)
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('events')} className="hover:text-amber-400 transition-colors">
                  {t('navEvents')}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('notices')} className="hover:text-amber-400 transition-colors">
                  {t('navNotices')}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('alumni')} className="hover:text-amber-400 transition-colors">
                  {t('navAlumni')}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Platoon HQ Details */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-emerald-500 pl-2">
              Platoon Headquarters
            </h4>
            <ul className="space-y-3 text-xs text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>3 Ramna Regiment, 1 Battalion, BNCC Platoon Office, Campus Main Building</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>+880 1712-345678 (PUO Office)</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>platoon.hq@bncc.gov.bd</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Google Sheets Database Integration Info */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-emerald-500 pl-2">
              Database & Cloud Sync
            </h4>
            <p className="text-xs text-slate-400 mb-3 leading-relaxed">
              Cadet profile registrations are synced directly into Google Sheets spreadsheet for seamless HQ records management.
            </p>
            <a
              href={sheetsConfig.sheetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-emerald-900/60 hover:bg-emerald-800 text-emerald-200 text-xs font-bold border border-emerald-700/60 transition-colors"
            >
              <span>View Google Sheet Database</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>

        {/* Divider & Copyright */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} BNCC Platoon Headquarters. All Rights Reserved.</p>
          <p className="flex items-center gap-1">
            <span>Servant to the Nation with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 inline" />
            <span>Knowledge and Discipline</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
