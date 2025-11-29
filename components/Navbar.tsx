"use client";

import React, { useState } from 'react';
import { Menu, X, Hexagon } from 'lucide-react';
import { NavItem } from '../types';
import { useLanguage } from './LanguageProvider';
import LanguageToggle from './LanguageToggle';

const createNavItems = (lang: 'en' | 'zh'): NavItem[] => {
  if (lang === 'en') {
    return [
      { label: 'Home', href: '#hero' },
      { label: 'About QNQ', href: '#about' },
      { label: 'Features', href: '#modules' },
      { label: 'Flow', href: '#flow' },
      { label: 'Architecture', href: '#architecture' },
    ];
  }
  return [
    { label: '首页', href: '#hero' },
    { label: '关于 QNQ', href: '#about' },
    { label: '功能模块', href: '#modules' },
    { label: '核心流程', href: '#flow' },
    { label: '技术架构', href: '#architecture' },
  ];
};

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { lang } = useLanguage();
  const navItems = createNavItems(lang);

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    
    // Find element and scroll
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <a 
              href="#hero" 
              className="flex-shrink-0 flex items-center gap-2 cursor-pointer" 
              onClick={(e) => handleNavClick(e, '#hero')}
            >
              <Hexagon className="h-8 w-8 text-blue-600 fill-blue-100" />
              <span className="font-bold text-xl tracking-tight text-slate-900">
                QNQ Tech
              </span>
            </a>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-slate-600 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                {item.label}
              </a>
            ))}
            <LanguageToggle />
            {/* Contact button hidden as requested */}
            {/* <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-lg shadow-blue-600/20"
            >
              联系我们
            </a> */}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center gap-2 md:hidden">
            <LanguageToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-slate-500 hover:bg-slate-100 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="block text-slate-600 hover:text-blue-600 hover:bg-blue-50 px-3 py-2 rounded-md text-base font-medium"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;