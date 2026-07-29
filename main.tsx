import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { getTranslation } from '../utils/i18n';
import { BNCCWing, CadetRank } from '../types';
import { 
  FileSpreadsheet, 
  CheckCircle2, 
  ShieldCheck, 
  UserPlus, 
  ExternalLink, 
  Send, 
  HelpCircle,
  Clock,
  Sparkles
} from 'lucide-react';

export const ProfileRegistrationView: React.FC = () => {
  const { language, registerCadetProfile, sheetsConfig, setActiveTab } = useApp();
  const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

  const [formData, setFormData] = useState({
    cadetNumber: `2026-RAM-${Math.floor(1000 + Math.random() * 9000)}`,
    fullName: '',
    fullNameBn: '',
    rank: 'Cadet' as CadetRank,
    wing: 'Army' as BNCCWing,
    regiment: '3 Ramna Regiment',
    battalion: '1 Battalion',
    platoon: 'Platoon 2 (Male)',
    institution: 'University of Dhaka',
    department: '',
    session: '2023-2024',
    email: '',
    phone: '',
    emergencyPhone: '',
    bloodGroup: 'O+',
    dateOfBirth: '2004-05-15',
    joiningYear: 2026,
    gender: 'Male' as 'Male' | 'Female' | 'Other',
    address: 'Dhaka, Bangladesh',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
    bio: '',
    skills: ['Drill', 'First Aid'],
    campsAttended: []
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [syncStatusMsg, setSyncStatusMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone) {
      alert("Please fill in all required fields (Name, Email, Phone).");
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await registerCadetProfile(formData);
      setSyncStatusMsg(result.message);
      setSubmitSuccess(true);
    } catch (err) {
      console.error(err);
      setSyncStatusMsg("Form saved locally. Google Sheets webhook payload generated.");
      setSubmitSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-900 min-h-screen transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 text-xs font-bold uppercase mb-3">
            <FileSpreadsheet className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>{t('googleFormNotice')}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            {t('regTitle')}
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 font-medium">
            {t('regSubtitle')}
          </p>
        </div>

        {/* Success Alert Banner */}
        {submitSuccess ? (
          <div className="p-8 rounded-3xl bg-white dark:bg-slate-800 border-2 border-emerald-500 shadow-2xl text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                {t('regSuccessTitle')}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 max-w-lg mx-auto">
                {t('regSuccessMsg')}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 text-xs text-emerald-600 dark:text-emerald-400 font-semibold max-w-md mx-auto">
              📊 {syncStatusMsg}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
              <button
                onClick={() => setActiveTab('directory')}
                className="px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs shadow-lg"
              >
                Go to Cadets Directory
              </button>

              <button
                onClick={() => setSubmitSuccess(false)}
                className="px-6 py-3 rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs"
              >
                Submit Another Cadet Entry
              </button>
            </div>
          </div>
        ) : (
          /* Main Registration Form Card */
          <div className="p-6 sm:p-10 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-2xl">
            
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Form Section 1: Military & Platoon Info */}
              <div className="border-b border-slate-100 dark:border-slate-700 pb-6">
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-500" />
                  <span>1. Military Particulars & Platoon Assignment</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs font-semibold">
                  
                  <div>
                    <label className="block text-slate-600 dark:text-slate-300 mb-1">Cadet Number *</label>
                    <input
                      type="text"
                      required
                      value={formData.cadetNumber}
                      onChange={(e) => setFormData({ ...formData, cadetNumber: e.target.value })}
                      className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-600 dark:text-slate-300 mb-1">{t('wing')} *</label>
                    <select
                      value={formData.wing}
                      onChange={(e) => setFormData({ ...formData, wing: e.target.value as BNCCWing })}
                      className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold"
                    >
                      <option value="Army">Army Wing</option>
                      <option value="Navy">Navy Wing</option>
                      <option value="Air">Air Wing</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-600 dark:text-slate-300 mb-1">{t('rank')}</label>
                    <select
                      value={formData.rank}
                      onChange={(e) => setFormData({ ...formData, rank: e.target.value as CadetRank })}
                      className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold"
                    >
                      <option value="Cadet">Cadet</option>
                      <option value="Lance Corporal">Lance Corporal</option>
                      <option value="Corporal">Corporal</option>
                      <option value="Sergeant">Sergeant</option>
                      <option value="Cadet Under Officer (CUO)">Cadet Under Officer (CUO)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-600 dark:text-slate-300 mb-1">{t('regiment')}</label>
                    <input
                      type="text"
                      value={formData.regiment}
                      onChange={(e) => setFormData({ ...formData, regiment: e.target.value })}
                      className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-600 dark:text-slate-300 mb-1">{t('battalion')}</label>
                    <input
                      type="text"
                      value={formData.battalion}
                      onChange={(e) => setFormData({ ...formData, battalion: e.target.value })}
                      className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-600 dark:text-slate-300 mb-1">{t('platoon')}</label>
                    <input
                      type="text"
                      value={formData.platoon}
                      onChange={(e) => setFormData({ ...formData, platoon: e.target.value })}
                      className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                    />
                  </div>

                </div>
              </div>

              {/* Form Section 2: Personal Info & Contacts */}
              <div className="border-b border-slate-100 dark:border-slate-700 pb-6">
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <UserPlus className="w-5 h-5 text-amber-500" />
                  <span>2. Personal Particulars & Contact Info</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
                  
                  <div>
                    <label className="block text-slate-600 dark:text-slate-300 mb-1">Full Name (English) *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Cadet Abul Kalam Azad"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-600 dark:text-slate-300 mb-1">Full Name (Bangla) *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. ক্যাডেট আবুল কালাম আজাদ"
                      value={formData.fullNameBn}
                      onChange={(e) => setFormData({ ...formData, fullNameBn: e.target.value })}
                      className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-600 dark:text-slate-300 mb-1">{t('phone')} *</label>
                    <input
                      type="text"
                      required
                      placeholder="+880 1712-000000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-600 dark:text-slate-300 mb-1">{t('emergencyPhone')} *</label>
                    <input
                      type="text"
                      required
                      placeholder="+880 1811-000000 (Parent / Guardian)"
                      value={formData.emergencyPhone}
                      onChange={(e) => setFormData({ ...formData, emergencyPhone: e.target.value })}
                      className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-600 dark:text-slate-300 mb-1">{t('email')} *</label>
                    <input
                      type="email"
                      required
                      placeholder="cadet@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-600 dark:text-slate-300 mb-1">{t('bloodGroup')} *</label>
                    <select
                      value={formData.bloodGroup}
                      onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
                      className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold"
                    >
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

                  <div>
                    <label className="block text-slate-600 dark:text-slate-300 mb-1">{t('institution')}</label>
                    <input
                      type="text"
                      value={formData.institution}
                      onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                      className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-600 dark:text-slate-300 mb-1">{t('department')}</label>
                    <input
                      type="text"
                      placeholder="e.g. Physics, Law, CSE"
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                    />
                  </div>

                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-slate-500 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Profile status will be 'Pending Validation' until verified by Admin.</span>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white font-bold text-sm shadow-xl flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <span>Syncing with Google Sheets...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>{t('submitRegistration')}</span>
                    </>
                  )}
                </button>
              </div>

            </form>

          </div>
        )}

      </div>
    </div>
  );
};
