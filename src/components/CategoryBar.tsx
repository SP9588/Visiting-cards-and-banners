import React from 'react';
import { Search, Layers, CheckCircle2 } from 'lucide-react';
import { CategoryType, CardFormat } from '../types';

interface CategoryBarProps {
  selectedCategory: CategoryType;
  setSelectedCategory: (cat: CategoryType) => void;
  selectedFormat: CardFormat | 'all';
  setSelectedFormat: (fmt: CardFormat | 'all') => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  totalCards: number;
}

export const CATEGORIES_LIST: { id: CategoryType; label: string; icon: string }[] = [
  { id: 'all', label: 'All Businesses & Jobs', icon: '🌐' },
  { id: 'raw_materials_construction', label: 'Cements, TMT, Iron & Bricks', icon: '🏗️' },
  { id: 'jewellery', label: 'Jewellery Shops', icon: '💎' },
  { id: 'legal_lawyer', label: 'Lawyers & Visiting Cards', icon: '⚖️' },
  { id: 'hospital_clinic', label: 'Hospitals & Clinics', icon: '🏥' },
  { id: 'music_dance_coaching', label: 'Music & Dance Academies', icon: '🎵' },
  { id: 'tour_travel_transport', label: 'Tour, Travels & Schedules', icon: '🚌' },
  { id: 'school_admission', label: 'School Admissions & Coaching', icon: '🎓' },
  { id: 'mobile_electronics', label: 'Mobile & Electronics Stores', icon: '📱' },
  { id: 'fashion_cloth', label: 'Fashion & Cloth Shops', icon: '👕' },
  { id: 'utensil_shoe', label: 'Utensil & Shoes Stores', icon: '👞' },
  { id: 'general_store', label: 'General Stores & Provisions', icon: '🛒' },
  { id: 'corporate_realestate', label: 'Corporate & Real Estate', icon: '🏢' },
  { id: 'jobs_other', label: 'Custom Jobs & Services', icon: '💼' },
];

export const FORMATS_LIST: { id: CardFormat | 'all'; label: string }[] = [
  { id: 'all', label: 'All Formats' },
  { id: 'visiting_card', label: 'Visiting Cards' },
  { id: 'poster', label: 'Job Posters' },
  { id: 'banner', label: 'Banners' },
  { id: 'digital_vcard', label: 'Digital vCards' },
];

export const CategoryBar: React.FC<CategoryBarProps> = ({
  selectedCategory,
  setSelectedCategory,
  selectedFormat,
  setSelectedFormat,
  searchQuery,
  setSearchQuery,
  totalCards
}) => {
  return (
    <div className="bg-white border-b border-slate-200 py-4 px-4 sm:px-6 lg:px-8 shadow-xs">
      <div className="max-w-7xl mx-auto space-y-4">
        
        {/* Top Search Bar & Format Filter */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          
          {/* Search Input */}
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Search className="w-5 h-5 text-indigo-600" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search global businesses, raw materials, TMT, cement, lawyers, hospitals, dance coaching, mobile shops..."
              className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white text-sm transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-xs font-medium text-slate-400 hover:text-slate-700"
              >
                Clear
              </button>
            )}
          </div>

          {/* Format Filter Switcher */}
          <div className="flex items-center gap-1 bg-slate-100 p-1.5 rounded-xl border border-slate-200 overflow-x-auto">
            <span className="text-xs text-slate-500 font-semibold px-2 hidden sm:inline flex items-center gap-1">
              <Layers className="w-3.5 h-3.5 text-indigo-600" /> Format:
            </span>
            {FORMATS_LIST.map((fmt) => (
              <button
                key={fmt.id}
                onClick={() => setSelectedFormat(fmt.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedFormat === fmt.id
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                }`}
              >
                {fmt.label}
              </button>
            ))}
          </div>

        </div>

        {/* Scrollable Category Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin scrollbar-thumb-slate-200">
          {CATEGORIES_LIST.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap border transition-all ${
                  isSelected
                    ? 'bg-indigo-50 border-indigo-300 text-indigo-700 shadow-xs'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300'
                }`}
              >
                <span className="text-sm">{cat.icon}</span>
                <span>{cat.label}</span>
                {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" />}
              </button>
            );
          })}
        </div>

        {/* Directory Counter Bar */}
        <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>
              Showing <strong className="text-slate-800 font-bold">{totalCards}</strong> live registered listings
            </span>
          </div>
          <div className="text-slate-500">
            Mandatory Registration Fee: <strong className="text-indigo-600 font-bold">₹500 INR</strong>
          </div>
        </div>

      </div>
    </div>
  );
};
