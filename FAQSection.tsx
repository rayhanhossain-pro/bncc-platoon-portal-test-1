import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Language, 
  ThemeMode, 
  CadetProfile, 
  Notice, 
  PlatoonEvent, 
  AlumniProfile, 
  AuditLog, 
  FieldPrivacySettings, 
  GoogleSheetsConfig, 
  UserAuth,
  CadetAchievement
} from '../types';
import { 
  initialCadets, 
  initialNotices, 
  initialEvents, 
  initialAlumni, 
  initialAuditLogs, 
  initialPrivacySettings, 
  initialSheetsConfig 
} from '../data/initialData';
import { sendCadetToGoogleSheets } from '../utils/sheetsSync';

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  
  auth: UserAuth;
  setAuthRole: (role: 'admin' | 'cadet' | 'visitor', cadetProfileId?: string) => void;
  
  activeTab: string;
  setActiveTab: (tab: string) => void;
  
  selectedCadetId: string | null;
  setSelectedCadetId: (id: string | null) => void;
  
  cadets: CadetProfile[];
  privacySettings: FieldPrivacySettings;
  updatePrivacySettings: (settings: FieldPrivacySettings) => void;
  
  registerCadetProfile: (profileData: Omit<CadetProfile, 'id' | 'validationStatus' | 'createdAt' | 'updatedAt' | 'achievements'>) => Promise<{ success: boolean; message: string }>;
  updateCadetProfile: (id: string, updatedFields: Partial<CadetProfile>) => void;
  validateCadetProfile: (id: string, status: 'Approved' | 'Rejected') => void;
  grantCadetEditAccess: (id: string, canEditOthers: boolean) => void;
  addCadetAchievement: (cadetId: string, achievement: Omit<CadetAchievement, 'id'>) => void;
  
  notices: Notice[];
  addNotice: (notice: Omit<Notice, 'id' | 'date'>) => void;
  deleteNotice: (id: string) => void;
  togglePinNotice: (id: string) => void;
  
  events: PlatoonEvent[];
  addEvent: (event: Omit<PlatoonEvent, 'id'>) => void;
  
  alumni: AlumniProfile[];
  addAlumni: (alumniData: Omit<AlumniProfile, 'id'>) => void;
  
  sheetsConfig: GoogleSheetsConfig;
  updateSheetsConfig: (config: GoogleSheetsConfig) => void;
  
  auditLogs: AuditLog[];
  addAuditLog: (action: AuditLog['action'], details: string, targetId?: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // 1. Language state
  const [language, setLanguageState] = useState<Language>(() => {
    return (localStorage.getItem('bncc_lang') as Language) || 'bn'; // Default Bangla
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('bncc_lang', lang);
  };

  const toggleLanguage = () => {
    setLanguage(language === 'bn' ? 'en' : 'bn');
  };

  // 2. Theme state
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    return (localStorage.getItem('bncc_theme') as ThemeMode) || 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('bncc_theme', theme);
  }, [theme]);

  const setTheme = (mode: ThemeMode) => {
    setThemeState(mode);
  };

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  // 3. Auth Mode
  const [auth, setAuth] = useState<UserAuth>(() => {
    const saved = localStorage.getItem('bncc_auth');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return {
      id: 'admin-1',
      name: 'PUO Md. Rafiqul Islam',
      email: 'platoon.commander@bncc.gov.bd',
      role: 'admin',
      canEditOthers: true
    };
  });

  const setAuthRole = (role: 'admin' | 'cadet' | 'visitor', cadetProfileId?: string) => {
    let newAuth: UserAuth;
    if (role === 'admin') {
      newAuth = {
        id: 'admin-1',
        name: 'PUO Md. Rafiqul Islam (Platoon Commander)',
        email: 'platoon.commander@bncc.gov.bd',
        role: 'admin',
        canEditOthers: true
      };
    } else if (role === 'cadet') {
      const activeCadet = cadets.find(c => c.id === (cadetProfileId || 'cadet-101')) || cadets[0];
      newAuth = {
        id: activeCadet.id,
        name: activeCadet.fullName,
        email: activeCadet.email,
        role: 'cadet',
        cadetProfileId: activeCadet.id,
        canEditOthers: false
      };
    } else {
      newAuth = {
        id: 'visitor-guest',
        name: 'Guest Visitor',
        email: 'visitor@bncc.org',
        role: 'visitor',
        canEditOthers: false
      };
    }
    setAuth(newAuth);
    localStorage.setItem('bncc_auth', JSON.stringify(newAuth));
  };

  // 4. Navigation Tab & Selected Profile
  const [activeTab, setActiveTab] = useState<string>('landing');
  const [selectedCadetId, setSelectedCadetId] = useState<string | null>('cadet-101');

  // 5. Data Collections with LocalStorage Persistence
  const [cadets, setCadets] = useState<CadetProfile[]>(() => {
    const saved = localStorage.getItem('bncc_cadets');
    return saved ? JSON.parse(saved) : initialCadets;
  });

  useEffect(() => {
    localStorage.setItem('bncc_cadets', JSON.stringify(cadets));
  }, [cadets]);

  const [privacySettings, setPrivacySettings] = useState<FieldPrivacySettings>(() => {
    const saved = localStorage.getItem('bncc_privacy');
    return saved ? JSON.parse(saved) : initialPrivacySettings;
  });

  const updatePrivacySettings = (newSettings: FieldPrivacySettings) => {
    setPrivacySettings(newSettings);
    localStorage.setItem('bncc_privacy', JSON.stringify(newSettings));
    addAuditLog('PRIVACY_UPDATE', 'Updated cadet field privacy settings');
  };

  const [notices, setNotices] = useState<Notice[]>(() => {
    const saved = localStorage.getItem('bncc_notices');
    return saved ? JSON.parse(saved) : initialNotices;
  });

  useEffect(() => {
    localStorage.setItem('bncc_notices', JSON.stringify(notices));
  }, [notices]);

  const [events, setEvents] = useState<PlatoonEvent[]>(() => {
    const saved = localStorage.getItem('bncc_events');
    return saved ? JSON.parse(saved) : initialEvents;
  });

  useEffect(() => {
    localStorage.setItem('bncc_events', JSON.stringify(events));
  }, [events]);

  const [alumni, setAlumni] = useState<AlumniProfile[]>(() => {
    const saved = localStorage.getItem('bncc_alumni');
    return saved ? JSON.parse(saved) : initialAlumni;
  });

  useEffect(() => {
    localStorage.setItem('bncc_alumni', JSON.stringify(alumni));
  }, [alumni]);

  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => {
    const saved = localStorage.getItem('bncc_audit');
    return saved ? JSON.parse(saved) : initialAuditLogs;
  });

  useEffect(() => {
    localStorage.setItem('bncc_audit', JSON.stringify(auditLogs));
  }, [auditLogs]);

  const [sheetsConfig, setSheetsConfig] = useState<GoogleSheetsConfig>(() => {
    const saved = localStorage.getItem('bncc_sheets');
    return saved ? JSON.parse(saved) : initialSheetsConfig;
  });

  const updateSheetsConfig = (cfg: GoogleSheetsConfig) => {
    setSheetsConfig(cfg);
    localStorage.setItem('bncc_sheets', JSON.stringify(cfg));
  };

  const addAuditLog = (action: AuditLog['action'], details: string, targetId?: string) => {
    const newLog: AuditLog = {
      id: 'log-' + Date.now(),
      timestamp: new Date().toISOString(),
      actorId: auth.id,
      actorName: auth.name,
      actorRole: auth.role.toUpperCase(),
      action,
      details,
      targetId
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  // Actions
  const registerCadetProfile = async (
    profileData: Omit<CadetProfile, 'id' | 'validationStatus' | 'createdAt' | 'updatedAt' | 'achievements'>
  ) => {
    const id = 'cadet-' + Date.now();
    const newCadet: CadetProfile = {
      ...profileData,
      id,
      validationStatus: 'Pending', // All new cadet profiles require Admin validation!
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      achievements: []
    };

    setCadets(prev => [newCadet, ...prev]);
    addAuditLog('PROFILE_REGISTER', `Cadet ${newCadet.fullName} (${newCadet.cadetNumber}) registered profile.`, id);

    // Sync to Google Sheets!
    const syncResult = await sendCadetToGoogleSheets(newCadet, sheetsConfig);
    addAuditLog('SHEETS_SYNC', `Google Sheets sync: ${syncResult.message}`, id);

    return syncResult;
  };

  const updateCadetProfile = (id: string, updatedFields: Partial<CadetProfile>) => {
    setCadets(prev => prev.map(c => {
      if (c.id === id) {
        return {
          ...c,
          ...updatedFields,
          updatedAt: new Date().toISOString()
        };
      }
      return c;
    }));
    addAuditLog('PROFILE_UPDATE', `Profile updated for cadet ID: ${id}`, id);
  };

  const validateCadetProfile = (id: string, status: 'Approved' | 'Rejected') => {
    setCadets(prev => prev.map(c => {
      if (c.id === id) {
        return {
          ...c,
          validationStatus: status,
          validatedBy: auth.name,
          validatedAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
      }
      return c;
    }));

    const actionType = status === 'Approved' ? 'PROFILE_APPROVE' : 'PROFILE_REJECT';
    addAuditLog(actionType, `Admin ${auth.name} set cadet status to ${status}`, id);
  };

  const grantCadetEditAccess = (id: string, canEditOthers: boolean) => {
    if (auth.role === 'cadet' && auth.cadetProfileId === id) {
      setAuth(prev => ({ ...prev, canEditOthers }));
    }
    addAuditLog('PROFILE_UPDATE', `Admin granted edit permissions (${canEditOthers}) to cadet ID ${id}`, id);
  };

  const addCadetAchievement = (cadetId: string, achievement: Omit<CadetAchievement, 'id'>) => {
    const newAch: CadetAchievement = {
      ...achievement,
      id: 'ach-' + Date.now()
    };

    setCadets(prev => prev.map(c => {
      if (c.id === cadetId) {
        return {
          ...c,
          achievements: [newAch, ...(c.achievements || [])],
          updatedAt: new Date().toISOString()
        };
      }
      return c;
    }));

    addAuditLog('PROFILE_UPDATE', `Added new achievement "${achievement.title}" for cadet ID ${cadetId}`, cadetId);
  };

  const addNotice = (notice: Omit<Notice, 'id' | 'date'>) => {
    const newNotice: Notice = {
      ...notice,
      id: 'notice-' + Date.now(),
      date: new Date().toISOString().split('T')[0]
    };
    setNotices(prev => [newNotice, ...prev]);
    addAuditLog('NOTICE_CREATE', `Published notice: "${notice.title}"`);
  };

  const deleteNotice = (id: string) => {
    setNotices(prev => prev.filter(n => n.id !== id));
  };

  const togglePinNotice = (id: string) => {
    setNotices(prev => prev.map(n => n.id === id ? { ...n, pinned: !n.pinned } : n));
  };

  const addEvent = (event: Omit<PlatoonEvent, 'id'>) => {
    const newEvent: PlatoonEvent = {
      ...event,
      id: 'evt-' + Date.now()
    };
    setEvents(prev => [newEvent, ...prev]);
  };

  const addAlumni = (alumniData: Omit<AlumniProfile, 'id'>) => {
    const newAlumni: AlumniProfile = {
      ...alumniData,
      id: 'alum-' + Date.now()
    };
    setAlumni(prev => [newAlumni, ...prev]);
    addAuditLog('ALUMNI_CREATE', `Added Alumni record: ${alumniData.fullName}`);
  };

  return (
    <AppContext.Provider value={{
      language,
      setLanguage,
      toggleLanguage,
      theme,
      setTheme,
      toggleTheme,
      auth,
      setAuthRole,
      activeTab,
      setActiveTab,
      selectedCadetId,
      setSelectedCadetId,
      cadets,
      privacySettings,
      updatePrivacySettings,
      registerCadetProfile,
      updateCadetProfile,
      validateCadetProfile,
      grantCadetEditAccess,
      addCadetAchievement,
      notices,
      addNotice,
      deleteNotice,
      togglePinNotice,
      events,
      addEvent,
      alumni,
      addAlumni,
      sheetsConfig,
      updateSheetsConfig,
      auditLogs,
      addAuditLog
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
