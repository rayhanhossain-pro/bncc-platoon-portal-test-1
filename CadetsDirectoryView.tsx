import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { getTranslation } from '../utils/i18n';
import { 
  Shield, 
  Menu, 
  X, 
  Sun, 
  Moon, 
  Globe, 
  User, 
  UserCheck, 
  FileSpreadsheet, 
  Bell, 
  Calendar, 
  Users, 
  BookOpen, 
  Phone, 
  ChevronDown,
  UserPlus
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { 
    language, 
    toggleLanguage, 
    theme, 
    toggleTheme, 
    auth, 
    setAuthRole, 
    activeTab, 
    setActiveTab,
    cadets,
    setSelectedCadetId
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);

  const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

  const navItems = [
    { id: 'landing', label: t('navHome'), icon: Shield },
    { id: 'events', label: t('navEvents'), icon: Calendar },
    { id: 'notices', label: t('navNotices'), icon: Bell },
    { id: 'directory', label: t('navCadets'), icon: Users },
    { id: 'alumni', label: t('navAlumni'), icon: BookOpen },
    { id: 'contact', label: t('navContact'), icon: Phone },
  ];

  const myCadetProfile = cadets.find(c => c.id === auth.cadetProfileId) || cadets[0];

  return (
    <header className="sticky top-0 z-50 bg-slate-900/95 dark:bg-slate-950/95 backdrop-blur-md border-b border-emerald-800/40 text-white shadow-xl transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Platoon Title */}
          <div 
            onClick={() => { setActiveTab('landing'); }} 
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="relative flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-emerald-700 via-emerald-800 to-slate-900 border-2 border-emerald-500 shadow-lg group-hover:scale-105 transition-transform">
              <Shield className="w-7 h-7 text-amber-400" />
              <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-[10px] font-bold text-white border border-white">
                BD
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg sm:text-xl tracking-tight text-white group-hover:text-emerald-400 transition-colors">
                  {t('appName')}
                </span>
                <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] uppercase font-semibold bg-emerald-900/80 text-emerald-300 border border-emerald-700 rounded-full">
                  BNCC HQ
                </span>
              </div>
              <p className="text-xs text-emerald-400 font-medium">
                {t('motto')} (Knowledge & Discipline)
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                  }}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                    isActive 
                      ? 'bg-emerald-800/90 text-white shadow-md shadow-emerald-900/50 border border-emerald-600/50' 
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Control Bar: Registration, Mode Switcher, Lang, Theme */}
          <div className="hidden lg:flex items-center gap-3">
            
            {/* Cadet Register Button */}
            <button
              onClick={() => setActiveTab('register')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                activeTab === 'register'
                  ? 'bg-amber-500 text-slate-950 shadow-lg'
                  : 'bg-emerald-700/80 hover:bg-emerald-600 text-white border border-emerald-500/50 shadow-md'
              }`}
            >
              <UserPlus className="w-3.5 h-3.5 text-amber-300" />
              <span>{t('navRegister')}</span>
            </button>

            {/* Admin Portal Button */}
            <button
              onClick={() => setActiveTab('admin')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                activeTab === 'admin'
                  ? 'bg-amber-500 text-slate-950 shadow-lg'
                  : 'bg-slate-800 hover:bg-slate-700 text-amber-400 border border-amber-500/40'
              }`}
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-amber-400" />
              <span>{t('navAdmin')}</span>
            </button>

            {/* Quick Login Role Selector Dropdown */}
            <div className="relative">
              <button
                onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-xs font-medium text-slate-200 border border-slate-700 transition-colors"
                title="Switch UI User Role"
              >
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="capitalize">{auth.role}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {roleDropdownOpen && (
                <div className="absolute right-0 mt-2 w-52 rounded-xl bg-slate-900 border border-slate-700 shadow-2xl py-2 z-50 text-xs text-slate-200">
                  <div className="px-3 py-1 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                    {t('loginAs')}
                  </div>
                  <button
                    onClick={() => {
                      setAuthRole('visitor');
                      setRoleDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-slate-800 ${
                      auth.role === 'visitor' ? 'text-amber-400 font-bold bg-slate-800/50' : ''
                    }`}
                  >
                    <span>{t('visitor')}</span>
                    <User className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                  <button
                    onClick={() => {
                      setAuthRole('cadet', myCadetProfile.id);
                      setRoleDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-slate-800 ${
                      auth.role === 'cadet' ? 'text-emerald-400 font-bold bg-slate-800/50' : ''
                    }`}
                  >
                    <span>{t('cadet')} ({myCadetProfile.rank})</span>
                    <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                  </button>
                  <button
                    onClick={() => {
                      setAuthRole('admin');
                      setRoleDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-slate-800 ${
                      auth.role === 'admin' ? 'text-amber-400 font-bold bg-slate-800/50' : ''
                    }`}
                  >
                    <span>{t('admin')} (PUO)</span>
                    <Shield className="w-3.5 h-3.5 text-amber-400" />
                  </button>
                </div>
              )}
            </div>

            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-amber-400 border border-slate-700 transition-colors"
              title="Toggle Bangla / English"
            >
              <Globe className="w-3.5 h-3.5 text-amber-400" />
              <span>{language === 'bn' ? 'বাংলা' : 'EN'}</span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-amber-400 border border-slate-700 transition-colors"
              title="Toggle Light / Dark Mode"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-300" />
              )}
            </button>

            {/* My Profile Quick Button */}
            {auth.role === 'cadet' && (
              <button
                onClick={() => {
                  if (auth.cadetProfileId) {
                    setSelectedCadetId(auth.cadetProfileId);
                    setActiveTab('profile');
                  }
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-900/90 hover:bg-emerald-800 text-emerald-200 border border-emerald-600/50 text-xs font-semibold"
              >
                <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>{t('navMyProfile')}</span>
              </button>
            )}
          </div>

          {/* Mobile menu trigger button */}
          <div className="flex xl:hidden items-center gap-2">
            <button
              onClick={toggleLanguage}
              className="px-2 py-1 rounded bg-slate-800 text-xs text-amber-400 font-bold border border-slate-700"
            >
              {language === 'bn' ? 'বাংলা' : 'EN'}
            </button>
            <button
              onClick={toggleTheme}
              className="p-1.5 rounded bg-slate-800 text-slate-200"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-800 text-slate-200 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-slate-900 border-t border-slate-800 px-4 py-4 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium ${
                    isActive 
                      ? 'bg-emerald-800 text-white font-bold' 
                      : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4 text-amber-400" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-slate-800 flex flex-col gap-2">
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setActiveTab('register');
                  setMobileMenuOpen(false);
                }}
                className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-emerald-700 text-white text-xs font-bold"
              >
                <UserPlus className="w-4 h-4 text-amber-300" />
                <span>{t('navRegister')}</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab('admin');
                  setMobileMenuOpen(false);
                }}
                className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-slate-800 text-amber-400 border border-amber-500/40 text-xs font-bold"
              >
                <FileSpreadsheet className="w-4 h-4" />
                <span>{t('navAdmin')}</span>
              </button>
            </div>

            <div className="flex items-center justify-between p-2 rounded-lg bg-slate-800/80 text-xs text-slate-300">
              <span>{t('loginAs')}: <strong className="capitalize text-emerald-400">{auth.role}</strong></span>
              <div className="flex gap-1">
                <button 
                  onClick={() => setAuthRole('visitor')} 
                  className={`px-2 py-1 rounded text-[10px] ${auth.role === 'visitor' ? 'bg-amber-500 text-black font-bold' : 'bg-slate-700'}`}
                >
                  Visitor
                </button>
                <button 
                  onClick={() => setAuthRole('cadet')} 
                  className={`px-2 py-1 rounded text-[10px] ${auth.role === 'cadet' ? 'bg-emerald-600 text-white font-bold' : 'bg-slate-700'}`}
                >
                  Cadet
                </button>
                <button 
                  onClick={() => setAuthRole('admin')} 
                  className={`px-2 py-1 rounded text-[10px] ${auth.role === 'admin' ? 'bg-amber-500 text-black font-bold' : 'bg-slate-700'}`}
                >
                  Admin
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
