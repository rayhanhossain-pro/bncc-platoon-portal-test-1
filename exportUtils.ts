export type Language = 'bn' | 'en';
export type ThemeMode = 'light' | 'dark';

export type BNCCWing = 'Army' | 'Navy' | 'Air';

export type CadetRank = 
  | 'Cadet'
  | 'Lance Corporal'
  | 'Corporal'
  | 'Sergeant'
  | 'Cadet Under Officer (CUO)'
  | 'Junior Under Officer (JUO)'
  | 'Cadet Senior Under Officer (CSUO)'
  | 'Platoon Under Officer (PUO)'
  | 'Professor Under Officer (PUO)';

export type ValidationStatus = 'Pending' | 'Approved' | 'Rejected';

export interface CadetAchievement {
  id: string;
  title: string;
  description: string;
  date: string;
  category: 'Camp' | 'Firing' | 'Drill' | 'Sports' | 'Cultural' | 'Academic' | 'National';
  imageUrl?: string;
  issuedBy?: string;
  verified: boolean;
}

export interface CadetProfile {
  id: string;
  cadetNumber: string; // e.g. "2024-RAM-1089"
  fullName: string;
  fullNameBn: string;
  rank: CadetRank;
  wing: BNCCWing;
  regiment: string; // e.g. "3 Ramna Regiment"
  battalion: string; // e.g. "1 Battalion"
  platoon: string; // e.g. "Platoon 2 (Male)" or "Platoon 5 (Female)"
  institution: string;
  department?: string;
  session?: string;
  email: string;
  phone: string;
  emergencyPhone: string;
  bloodGroup: string;
  dateOfBirth: string;
  joiningYear: number;
  gender: 'Male' | 'Female' | 'Other';
  address: string;
  photoUrl: string;
  validationStatus: ValidationStatus;
  validatedBy?: string;
  validatedAt?: string;
  bio?: string;
  skills: string[];
  campsAttended: string[];
  achievements: CadetAchievement[];
  createdAt: string;
  updatedAt: string;
}

export interface FieldPrivacySettings {
  showPhoneToCadets: boolean;
  showEmergencyPhoneToCadets: boolean;
  showEmailToCadets: boolean;
  showAddressToCadets: boolean;
  showBloodGroupToCadets: boolean;
  showDOBToCadets: boolean;
  showAchievementsToCadets: boolean;
  showCampsToCadets: boolean;
}

export interface Notice {
  id: string;
  title: string;
  titleBn: string;
  content: string;
  contentBn: string;
  date: string;
  category: 'Parade' | 'Camp' | 'Urgent' | 'General' | 'Exam';
  priority: 'High' | 'Medium' | 'Normal';
  author: string;
  attachmentUrl?: string;
  pinned: boolean;
}

export interface PlatoonEvent {
  id: string;
  title: string;
  titleBn: string;
  description: string;
  descriptionBn: string;
  date: string;
  location: string;
  category: 'Annual Camp' | 'Firing Camp' | 'Drill Competition' | 'Social Service' | 'National Day' | 'Cultural';
  imageUrl: string;
  participatedCadetCount: number;
  featured: boolean;
}

export interface AlumniProfile {
  id: string;
  fullName: string;
  fullNameBn: string;
  cadetNumber: string;
  rankAchieved: CadetRank;
  passingYear: number;
  currentProfession: string;
  currentOrganization: string;
  phone?: string;
  email?: string;
  bloodGroup?: string;
  photoUrl?: string;
  note?: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  actorId: string;
  actorName: string;
  actorRole: string;
  action: 'PROFILE_REGISTER' | 'PROFILE_UPDATE' | 'PROFILE_APPROVE' | 'PROFILE_REJECT' | 'PRIVACY_UPDATE' | 'NOTICE_CREATE' | 'ALUMNI_CREATE' | 'EXCEL_EXPORT' | 'SHEETS_SYNC';
  details: string;
  targetId?: string;
}

export interface UserAuth {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'cadet' | 'visitor';
  cadetProfileId?: string;
  canEditOthers?: boolean; // Granted approval by admin
}

export interface GoogleSheetsConfig {
  scriptUrl: string; // Google Apps Script Web App URL
  formUrl: string; // Google Form Embed URL or Link
  sheetUrl: string; // Direct Google Sheet View URL
  lastSyncedAt?: string;
  syncMode: 'Webhook' | 'Direct' | 'Simulation';
}
