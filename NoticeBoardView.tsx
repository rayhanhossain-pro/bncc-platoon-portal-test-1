import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { getTranslation } from '../utils/i18n';
import { Image as ImageIcon, Maximize2, X, Filter } from 'lucide-react';

export const PhotoGallery: React.FC = () => {
  const { language } = useApp();
  const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

  const galleryItems = [
    {
      id: 1,
      title: language === 'bn' ? "বিজয় দিবস প্যারেড কন্টিনজেন্ট" : "Victory Day Parade Contingent",
      category: "catDrill",
      categoryLabel: t('catDrill'),
      imageUrl: "/src/assets/images/bncc_hero_parade_1785335762158.jpg",
      date: "2025-12-16",
      location: "National Parade Ground"
    },
    {
      id: 2,
      title: language === 'bn' ? "বার্ষিক ফায়ারিং ক্যাডার অনুশীলন" : "Annual Rifle Firing Cadre",
      category: "catFiring",
      categoryLabel: t('catFiring'),
      imageUrl: "/src/assets/images/bncc_camp_training_1785335776254.jpg",
      date: "2025-11-20",
      location: "Savar Cantonment Range"
    },
    {
      id: 3,
      title: language === 'bn' ? "স্বেচ্ছায় রক্তদান ও হেলথ ক্যাম্প" : "Voluntary Blood Donation Drive",
      category: "catSocial",
      categoryLabel: t('catSocial'),
      imageUrl: "https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&q=80&w=800",
      date: "2025-09-14",
      location: "Campus STC Auditorium"
    },
    {
      id: 4,
      title: language === 'bn' ? "নৌ শাখা সেমাফোর ও সল্ট ওয়াটার ড্রিল" : "Navy Wing Semaphore & Sea Drill",
      category: "catCamp",
      categoryLabel: t('catCamp'),
      imageUrl: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800",
      date: "2025-08-05",
      location: "Chattogram Naval Base"
    },
    {
      id: 5,
      title: language === 'bn' ? "বন্যা পরবর্তী ত্রাণ ও উদ্ধার অভিযান" : "Post-Flood Emergency Relief",
      category: "catSocial",
      categoryLabel: t('catSocial'),
      imageUrl: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800",
      date: "2025-07-28",
      location: "Feni District"
    },
    {
      id: 6,
      title: language === 'bn' ? "বার্ষিক সাংস্কৃতিক ও বিতর্ক উৎসব" : "Annual Cultural & Debating Fest",
      category: "catCultural",
      categoryLabel: t('catCultural'),
      imageUrl: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800",
      date: "2025-05-12",
      location: "Battalion HQ Auditorium"
    }
  ];

  const categories = [
    { id: 'all', label: t('allCategories') },
    { id: 'catDrill', label: t('catDrill') },
    { id: 'catCamp', label: t('catCamp') },
    { id: 'catFiring', label: t('catFiring') },
    { id: 'catSocial', label: t('catSocial') },
    { id: 'catCultural', label: t('catCultural') },
  ];

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeModalItem, setActiveModalItem] = useState<typeof galleryItems[0] | null>(null);

  const filteredItems = selectedCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  return (
    <section className="py-16 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
            <ImageIcon className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Platoon Media Archives</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            {t('galleryTitle')}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium">
            {t('gallerySubtitle')}
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-emerald-700 text-white shadow-lg border border-emerald-500'
                  : 'bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveModalItem(item)}
              className="group relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg cursor-pointer transform hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-full h-64 overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 brightness-90 group-hover:brightness-100"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              {/* Card Text & Badge */}
              <div className="absolute bottom-0 inset-x-0 p-5 text-white">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-800/90 text-emerald-200 text-[10px] font-bold uppercase tracking-wider mb-2 border border-emerald-600/50">
                  {item.categoryLabel}
                </span>
                <h3 className="font-bold text-base text-white group-hover:text-emerald-300 transition-colors line-clamp-1">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-300 font-medium mt-1">
                  📍 {item.location} • 📅 {item.date}
                </p>
              </div>

              {/* Zoom Hover Icon */}
              <div className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/80 text-white opacity-0 group-hover:opacity-100 transition-opacity border border-slate-700">
                <Maximize2 className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Image Modal Lightbox */}
      {activeModalItem && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden shadow-2xl text-white">
            <button
              onClick={() => setActiveModalItem(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-800/80 text-white hover:bg-red-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="w-full h-[400px] sm:h-[500px]">
              <img
                src={activeModalItem.imageUrl}
                alt={activeModalItem.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="p-6 bg-slate-900">
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-800 text-emerald-200 text-xs font-bold uppercase mb-2">
                {activeModalItem.categoryLabel}
              </span>
              <h3 className="text-2xl font-bold text-white mb-2">
                {activeModalItem.title}
              </h3>
              <p className="text-sm text-slate-300">
                Location: <strong>{activeModalItem.location}</strong> | Date: <strong>{activeModalItem.date}</strong>
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
