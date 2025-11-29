"use client";

import React from 'react';
import { Hexagon } from 'lucide-react';
import { useLanguage } from './LanguageProvider';

const Footer: React.FC = () => {
  const { lang } = useLanguage();
  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <Hexagon className="h-6 w-6 text-blue-500 fill-blue-900" />
            <span className="font-bold text-lg text-white">QNQ Tech</span>
          </div>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">
              {lang === 'en' ? 'Privacy policy' : '隐私政策'}
            </a>
            <a href="#" className="hover:text-white transition-colors">
              {lang === 'en' ? 'Terms of service' : '服务条款'}
            </a>
            <a href="#" className="hover:text-white transition-colors">
              {lang === 'en' ? 'Help center' : '帮助中心'}
            </a>
          </div>
        </div>
        <div className="mt-8 border-t border-slate-800 pt-8 text-sm text-center md:text-left">
          {lang === 'en' ? (
            <>&copy; {new Date().getFullYear()} QNQ Logistics Pte Ltd. All rights reserved. O2C Automation POC.</>
          ) : (
            <>&copy; {new Date().getFullYear()} QNQ Logistics Pte Ltd. 保留所有权利。O2C 自动化 POC。</>
          )}
        </div>
      </div>
    </footer>
  );
};

export default Footer;