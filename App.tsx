import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { getTranslation } from '../utils/i18n';
import { 
  Users, 
  Search, 
  Filter, 
  ShieldCheck, 
  Clock, 
  XCircle, 
  Phone, 
  Mail, 
  Droplet, 
  Award, 
  Lock, 
  Eye, 
  Building, 
  UserCheck,
  ShieldAlert
} from 'lucide-react';

export const CadetsDirectoryView: React.FC = () => {
  const { 
    language, 
    cadets, 
    privacySettings, 
    auth, 
    setSelectedCadetId, 
    setActiveTab 
  } = useApp();

  const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedWing, setSelectedWing] = useState('All');
  const [selectedRank, setSelectedRank] = useState('All');
  const [selectedBlood, setSelectedBlood] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('Approved'); // Default show validated cadets

  // Filter Cadets
  const filteredCadets = cadets.filter(c => {
    // Search match
    const matchSearch = 
      c.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.fullNameBn.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.cadetNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.department && c.department.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchWing = selectedWing === 'All' || c.wing === selectedWing;
    const matchRank = selectedRank === 'All' || c.rank.includes(selectedRank);
    const matchBlood = selectedBlood === 'All' || c.bloodGroup === selectedBlood;
    const matchStatus = selectedStatus === 'All' || c.validationStatus === selectedStatus;

    return matchSearch && matchWing && matchRank && matchBlood && matchStatus;
  });

  return (
    <div className="py-10 bg-slate-50 dark:bg-slate-900 min-h-screen transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-bold uppercase mb-2">
              <Users className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Platoon Roster</span>
            </div>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white">
              {t('directoryTitle')}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 font-medium">
              {t('directorySubtitle')}
            </p>
          </div>

          {/* Privacy Notice Banner */}
          <div className="px-4 py-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2 max-w-md">
            <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0" />
            <span>
              {auth.role === 'admin' 
                ? "Admin View: You have full access to view and validate all cadet data."
                : "Cadet Privacy Active: Contact info visibility is managed by Platoon Commander."}
            </span>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-lg mb-8 space-y-4">
          
          {/* Search Box */}
          <div className="relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t('searchCadet')}
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {/* Filters Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            
            {/* Wing Filter */}
            <div>
              <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">
                {t('filterWing')}
              </label>
              <select
                value={selectedWing}
                onChange={(e) => setSelectedWing(e.target.value)}
                className="w-full py-2 px-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs font-semibold focus:outline-none"
              >
                <option value="All">All Wings (Army/Navy/Air)</option>
                <option value="Army">Army Wing</option>
                <option value="Navy">Navy Wing</option>
                <option value="Air">Air Wing</option>
              </select>
            </div>

            {/* Blood Group Filter */}
            <div>
              <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">
                {t('filterBlood')}
              </label>
              <select
                value={selectedBlood}
                onChange={(e) => setSelectedBlood(e.target.value)}
                className="w-full py-2 px-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs font-semibold focus:outline-none"
              >
                <option value="All">All Blood Groups</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
              </select>
            </div>

            {/* Status Filter */}
            <div>
              <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">
                {t('filterStatus')}
              </label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full py-2 px-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs font-semibold focus:outline-none"
              >
                <option value="Approved">{t('statusApproved')} Only</option>
                <option value="Pending">{t('statusPending')}</option>
                <option value="Rejected">{t('statusRejected')}</option>
                <option value="All">All Statuses</option>
              </select>
            </div>

            {/* Rank Filter */}
            <div>
              <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">
                Rank Category
              </label>
              <select
                value={selectedRank}
                onChange={(e) => setSelectedRank(e.target.value)}
                className="w-full py-2 px-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs font-semibold focus:outline-none"
              >
                <option value="All">All Ranks</option>
                <option value="Officer">Under Officers (CUO / JUO)</option>
                <option value="Sergeant">Sergeant</option>
                <option value="Corporal">Corporal / Lance Corp</option>
                <option value="Cadet">Cadet</option>
              </select>
            </div>

          </div>
        </div>

        {/* Cadets Grid */}
        {filteredCadets.length === 0 ? (
          <div className="p-12 text-center bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
            <Users className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-800 dark:text-white">No Cadets Found</h3>
            <p className="text-xs text-slate-500 mt-1">
              Try adjusting your search query or filter parameters.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCadets.map((cadet) => {
              const isOwnProfile = auth.role === 'cadet' && auth.cadetProfileId === cadet.id;
              const isAdmin = auth.role === 'admin';

              // Field privacy rules check
              const canViewPhone = isAdmin || isOwnProfile || privacySettings.showPhoneToCadets;
              const canViewEmail = isAdmin || isOwnProfile || privacySettings.showEmailToCadets;
              const canViewBlood = isAdmin || isOwnProfile || privacySettings.showBloodGroupToCadets;

              return (
                <div
                  key={cadet.id}
                  className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 shadow-md hover:shadow-xl transition-all p-6 flex flex-col justify-between relative overflow-hidden group"
                >
                  {/* Status Badge */}
                  <div className="absolute top-4 right-4">
                    {cadet.validationStatus === 'Approved' ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 text-[10px] font-extrabold border border-emerald-300 dark:border-emerald-800">
                        <ShieldCheck className="w-3 h-3 text-emerald-500" />
                        <span>{t('statusApproved')}</span>
                      </span>
                    ) : cadet.validationStatus === 'Pending' ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 text-[10px] font-extrabold border border-amber-300 dark:border-amber-800">
                        <Clock className="w-3 h-3 text-amber-500" />
                        <span>{t('statusPending')}</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-100 dark:bg-red-950/80 text-red-700 dark:text-red-300 text-[10px] font-extrabold border border-red-300 dark:border-red-800">
                        <XCircle className="w-3 h-3 text-red-500" />
                        <span>{t('statusRejected')}</span>
                      </span>
                    )}
                  </div>

                  {/* Top Cadet Info */}
                  <div>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-16 h-16 rounded-full border-2 border-emerald-600 dark:border-emerald-500 overflow-hidden shrink-0 shadow-md">
                        <img
                          src={cadet.photoUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400"}
                          alt={cadet.fullName}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      <div>
                        <span className="px-2 py-0.5 rounded bg-emerald-900 text-emerald-200 text-[10px] font-bold uppercase tracking-wider">
                          {cadet.wing} Wing
                        </span>
                        <h3 className="text-base font-bold text-slate-900 dark:text-white mt-1 leading-snug">
                          {language === 'bn' ? cadet.fullNameBn : cadet.fullName}
                        </h3>
                        <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                          {cadet.rank}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2 py-3 border-y border-slate-100 dark:border-slate-700/60 text-xs">
                      
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500 dark:text-slate-400 font-medium">{t('cadetNumber')}:</span>
                        <span className="font-mono font-bold text-slate-800 dark:text-slate-200">{cadet.cadetNumber}</span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-slate-500 dark:text-slate-400 font-medium">{t('institution')}:</span>
                        <span className="font-semibold text-slate-800 dark:text-slate-200 truncate max-w-[180px]">{cadet.institution}</span>
                      </div>

                      {/* Phone visibility check */}
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1">
                          <Phone className="w-3.5 h-3.5 text-slate-400" />
                          <span>{t('phone')}:</span>
                        </span>
                        {canViewPhone ? (
                          <span className="font-semibold text-slate-800 dark:text-slate-200">{cadet.phone}</span>
                        ) : (
                          <span className="text-[11px] italic text-amber-600 dark:text-amber-400 flex items-center gap-1">
                            <Lock className="w-3 h-3" />
                            <span>Hidden by Admin</span>
                          </span>
                        )}
                      </div>

                      {/* Blood group check */}
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1">
                          <Droplet className="w-3.5 h-3.5 text-red-500" />
                          <span>{t('bloodGroup')}:</span>
                        </span>
                        {canViewBlood ? (
                          <span className="px-2 py-0.5 rounded bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300 font-bold text-[11px]">
                            {cadet.bloodGroup}
                          </span>
                        ) : (
                          <span className="text-[11px] text-slate-400">Restricted</span>
                        )}
                      </div>

                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-5 pt-3 flex items-center justify-between">
                    <span className="text-[11px] text-slate-500">
                      Joined: {cadet.joiningYear}
                    </span>

                    <button
                      onClick={() => {
                        setSelectedCadetId(cadet.id);
                        setActiveTab('profile');
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold transition-colors shadow-sm"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{t('viewProfile')}</span>
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
};
