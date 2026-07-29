import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { getTranslation } from '../utils/i18n';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const { language } = useApp();
  const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

  const faqs = [
    {
      q: language === 'bn' 
        ? "১. নতুন ক্যাডেট হিসেবে আমি কীভাবে প্লাটুনে রেজিস্ট্রেশন করব?" 
        : "1. How do I register as a new cadet in the platoon?",
      a: language === 'bn'
        ? "আমাদের ওয়েবসাইটের 'ক্যাডেট রেজিস্ট্রেশন' পেজে গিয়ে নির্ধারিত গুগল ফরমটির সকল তথ্য সঠিকভাব পূরণ করে জমা দিন। জমা দেওয়ার সাথে সাথেই আপনার ডাটা আমাদের গুগল শিট ডাটাবেসে যোগ হয়ে যাবে।"
        : "Go to the 'Cadet Registration' page on our website and complete the official form. Submitting the form automatically appends your data into our Google Sheets cadet database."
    },
    {
      q: language === 'bn' 
        ? "২. রেজিস্ট্রেশন করার পর আমার প্রোফাইল কখন ক্যাডেট ডিরেক্টরিতে দৃশ্যমান হবে?" 
        : "2. When will my profile become visible in the Cadets Directory after registration?",
      a: language === 'bn'
        ? "নিরাপত্তা ও ডাটা সঠিকতার স্বার্থে যেকোনো ক্যাডেট প্রোফাইল তৈরি করার পর তা প্রাথমিক অবস্থায় 'অপেক্ষমান' (Pending Validation) থাকে। প্লাটুন কমান্ডার বা এডমিন প্রোফাইলটি যাচাই করে অনুমোদন (Approved) দিলেই তা ক্যাডেট ডিরেক্টরিতে দৃশ্যমান হয়।"
        : "For security and data integrity, new cadet profiles default to 'Pending Validation'. Once reviewed and validated (Approved) by the Platoon Commander or Admin, it becomes visible in the public roster."
    },
    {
      q: language === 'bn' 
        ? "৩. আমি কি নিজের প্রোফাইল নিজে এডিট করতে পারব?" 
        : "3. Can I edit my own cadet profile information?",
      a: language === 'bn'
        ? "হ্যাঁ! যেকোনো অনুমোদিত ক্যাডেট তার নিজ প্রোফাইলে লগইন করে ফোন নম্বর, জরুরি নম্বর, দক্ষতা ও ক্যাম্পের অভিজ্ঞতা পরিবর্তন ও আপডেট করতে পারবেন। এডমিনও প্রয়োজনে আপনার ডাটা আপডেট করতে পারেন।"
        : "Yes! Any cadet can log into their profile view and update their own contact numbers, emergency phone, skills, and camp records. Admins can also update profile details when required."
    },
    {
      q: language === 'bn' 
        ? "৪. অন্যান্য ক্যাডেটরা কি আমার সকল তথ্য দেখতে পারবে?" 
        : "4. Can other cadets view all of my personal information?",
      a: language === 'bn'
        ? "না। ক্যাডেটদের ব্যক্তিগত গোপনীয়তা রক্ষায় এডমিন ফিল্ড প্রাইভেসি কন্ট্রোল করে থাকে। এডমিন যেসকল তথ্য (যেমন: ফোন নম্বর, জরুরি যোগাযোগ বা রক্তের গ্রুপ) সবার জন্য উন্মুক্ত রাখার অনুমতি দেবেন, কেবল সে বিষয়গুলোই অন্য ক্যাডেটরা দেখতে পারবে।"
        : "No. Admin enforces Field Privacy Controls to protect cadet confidentiality. Cadets only see other cadets' particulars according to fields explicitly enabled by the Platoon Admin."
    },
    {
      q: language === 'bn' 
        ? "৫. এই ওয়েবসাইটের ডাটা কীভাবে গুগল শিট ও ফর্মের সাথে যুক্ত থাকে?" 
        : "5. How is this website connected to Google Forms & Google Sheets?",
      a: language === 'bn'
        ? "আমাদের ওয়েবসাইটটিতে গুগল অ্যাপস স্ক্রিপ্ট (Google Apps Script Webhook) ইন্টিগ্রেশন রয়েছে। যখনই কেউ ফর্ম পূরণ করে, ডাটা রিয়েল-টাইমে গুগল শিটে জমা হয় এবং এডমিন চাইলেই সেখান থেকে এক্সেল (.xlsx) বা পিডিএফ (.pdf) ফরম্যাটে রেজিমেন্ট বা ব্যাটালিয়ন হেডকোয়ার্টার্সের জন্য রিপোর্ট তৈরি করতে পারেন।"
        : "Our portal features a direct Google Apps Script Webhook pipeline. Submissions update the master Google Sheet in real-time, enabling the Platoon Commander to export Excel and PDF reports for Battalion HQ."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Support & Guidance</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            {t('faqTitle')}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium">
            {t('faqSubtitle')}
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 shadow-md overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="font-bold text-base sm:text-lg text-slate-900 dark:text-white">
                    {faq.q}
                  </span>
                  <div className={`p-1.5 rounded-full ${isOpen ? 'bg-emerald-700 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-500'}`}>
                    {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-700/60 pt-4 bg-slate-50/50 dark:bg-slate-800/40">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
