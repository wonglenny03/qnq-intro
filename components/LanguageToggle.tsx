"use client";

import React from 'react';
import { Globe2 } from 'lucide-react';
import { useLanguage } from './LanguageProvider';

const LanguageToggle: React.FC = () => {
  const { lang, toggle } = useLanguage();

  const isEn = lang === 'en';

  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex items-center gap-2 rounded-full bg-slate-100/80 px-3 py-1 text-xs font-medium text-slate-700 shadow-sm border border-slate-200 hover:bg-white hover:text-slate-900 transition-all"
    >
      <Globe2 className="h-4 w-4 text-blue-500" />
      <span
        className={`relative flex h-6 w-16 items-center rounded-full bg-slate-200`}
      >
        <span
          className={`absolute h-5 w-8 rounded-full bg-white shadow-sm transition-transform ${
            isEn ? 'translate-x-1' : 'translate-x-7'
          }`}
        />
        <span
          className={`z-10 flex-1 text-center ${
            isEn ? 'text-slate-900' : 'text-slate-500'
          }`}
        >
          EN
        </span>
        <span
          className={`z-10 flex-1 text-center ${
            !isEn ? 'text-slate-900' : 'text-slate-500'
          }`}
        >
          中
        </span>
      </span>
    </button>
  );
};

export default LanguageToggle;


