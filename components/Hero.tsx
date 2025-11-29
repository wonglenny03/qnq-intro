"use client";

import React from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { useLanguage } from './LanguageProvider';

const Hero: React.FC = () => {
  const { lang } = useLanguage();

  const handleScroll = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative bg-gradient-to-br from-slate-50 via-blue-50/30 to-white pt-20 pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          
          <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left flex flex-col justify-center">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mb-6 w-fit mx-auto lg:mx-0">
              <span className="flex h-2 w-2 rounded-full bg-blue-600 mr-2"></span>
              {lang === 'en' ? 'O2C Digital Transformation POC' : 'O2C 数字化转型 POC'}
            </div>
            <h1 className="text-4xl tracking-tight font-extrabold text-slate-900 sm:text-5xl md:text-6xl lg:leading-tight">
              {lang === 'en' ? 'QNQ O2C Order Automation' : 'QNQ O2C 订单自动化'}
              <br className="hidden lg:inline" />
              <span className="text-blue-600">
                {lang === 'en' ? 'and E-Invoicing Platform' : '与电子发票平台'}
              </span>
            </h1>
            <p className="mt-6 text-base text-slate-600 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
              {lang === 'en'
                ? 'Designed for wholesale and cold-chain logistics. Automate the entire O2C flow with WhatsApp ordering, Email OCR, and PEPPOL e-invoicing, eliminating manual data entry.'
                : '专为批发与冷链物流行业设计。通过 WhatsApp 自动下单、Email OCR 智能识别、PEPPOL 发票自动化，实现全流程高效数字化，彻底告别繁琐人工录入。'}
            </p>
            <div className="mt-8 sm:max-w-lg sm:mx-auto sm:text-center lg:text-left lg:mx-0 flex flex-col sm:flex-row gap-4">
              {/* Demo button hidden as requested */}
              {/* <a
                href="#demo"
                className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 md:py-4 md:text-lg shadow-lg shadow-blue-600/30 transition-all"
              >
                查看演示
                <ArrowRight className="ml-2 h-5 w-5" />
              </a> */}
              <a
                href="#about"
                onClick={(e) => handleScroll(e, '#about')}
                className="inline-flex items-center justify-center px-8 py-3 border border-slate-300 text-base font-medium rounded-lg text-slate-700 bg-white hover:bg-slate-50 md:py-4 md:text-lg transition-all cursor-pointer"
              >
                {lang === 'en' ? 'Learn more' : '了解方案'}
              </a>
            </div>
            <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-500 justify-center lg:justify-start">
              <span className="flex items-center">
                <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                {lang === 'en' ? 'IRAS InvoiceNow compliant' : 'IRAS InvoiceNow 合规'}
              </span>
              <span className="flex items-center">
                <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                {lang === 'en' ? 'WhatsApp API integration' : 'WhatsApp API 集成'}
              </span>
              <span className="flex items-center">
                <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                {lang === 'en' ? 'Seamless NetSuite integration' : 'NetSuite 无缝对接'}
              </span>
            </div>
          </div>

          <div className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center">
            <div className="relative mx-auto w-full rounded-lg shadow-2xl lg:max-w-md overflow-hidden bg-white border border-slate-200">
               {/* Abstract UI Mockup */}
               <div className="bg-slate-100 p-2 border-b border-slate-200 flex gap-2">
                 <div className="w-3 h-3 rounded-full bg-red-400"></div>
                 <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                 <div className="w-3 h-3 rounded-full bg-green-400"></div>
               </div>
               <div className="p-6 space-y-4">
                  <div className="flex items-center space-x-4 p-4 bg-blue-50 rounded-lg border border-blue-100">
                    <div className="h-10 w-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">W</div>
                    <div>
                      <div className="text-sm font-semibold text-slate-800">收到 WhatsApp 订单</div>
                      <div className="text-xs text-slate-500">"需要 20kg 白菜, 10箱番茄..."</div>
                    </div>
                    <span className="ml-auto text-xs bg-green-100 text-green-700 px-2 py-1 rounded">已接收</span>
                  </div>
                  <div className="flex justify-center">
                     <div className="h-8 w-0.5 bg-slate-300"></div>
                  </div>
                  <div className="flex items-center space-x-4 p-4 bg-slate-50 rounded-lg border border-slate-100">
                    <div className="h-10 w-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">AI</div>
                    <div>
                      <div className="text-sm font-semibold text-slate-800">智能解析与匹配</div>
                      <div className="text-xs text-slate-500">SKU: CAB-001 (20kg), TOM-BX (10 Box)</div>
                    </div>
                     <span className="ml-auto text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">处理中</span>
                  </div>
                   <div className="flex justify-center">
                     <div className="h-8 w-0.5 bg-slate-300"></div>
                  </div>
                  <div className="flex items-center space-x-4 p-4 bg-slate-50 rounded-lg border border-slate-100">
                    <div className="h-10 w-10 bg-emerald-600 rounded-full flex items-center justify-center text-white font-bold">NS</div>
                    <div>
                      <div className="text-sm font-semibold text-slate-800">NetSuite 自动下单</div>
                      <div className="text-xs text-slate-500">Sales Order #SO-2024888 创建成功</div>
                    </div>
                     <span className="ml-auto text-xs bg-green-100 text-green-700 px-2 py-1 rounded">完成</span>
                  </div>
               </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;