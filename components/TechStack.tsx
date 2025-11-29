"use client";

import React from 'react';
import { Server, Layout, Database, Cloud } from 'lucide-react';
import { useLanguage } from './LanguageProvider';

const TechStack: React.FC = () => {
  const { lang } = useLanguage();
  return (
    <section id="architecture" className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
           <h2 className="text-base text-blue-400 font-semibold tracking-wide uppercase">
             {lang === 'en' ? 'Technology stack' : '技术架构'}
           </h2>
           <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
            {lang === 'en' ? 'Enterprise-grade high availability' : '企业级高可用架构'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Frontend */}
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
            <div className="flex items-center gap-3 mb-4 text-blue-400">
              <Layout className="h-6 w-6" />
              <h3 className="font-bold text-lg">
                {lang === 'en' ? 'Frontend experience layer' : '前端交互层'}
              </h3>
            </div>
            <ul className="space-y-2 text-slate-300 text-sm">
              <li className="flex items-center"><span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>Next.js (Admin Portal)</li>
              <li className="flex items-center"><span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>React + Tailwind CSS</li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                {lang === 'en' ? 'WhatsApp Business interface' : 'WhatsApp Business Interface'}
              </li>
            </ul>
          </div>

          {/* Backend */}
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
            <div className="flex items-center gap-3 mb-4 text-green-400">
              <Server className="h-6 w-6" />
              <h3 className="font-bold text-lg">
                {lang === 'en' ? 'Core services' : '核心服务层'}
              </h3>
            </div>
            <ul className="space-y-2 text-slate-300 text-sm">
              <li className="flex items-center"><span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>NestJS Microservices</li>
              <li className="flex items-center"><span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>BullMQ (消息队列)</li>
              <li className="flex items-center"><span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>Python NLP Service</li>
            </ul>
          </div>

          {/* Data */}
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
            <div className="flex items-center gap-3 mb-4 text-yellow-400">
              <Database className="h-6 w-6" />
              <h3 className="font-bold text-lg">
                {lang === 'en' ? 'Data layer' : '数据存储层'}
              </h3>
            </div>
            <ul className="space-y-2 text-slate-300 text-sm">
              <li className="flex items-center"><span className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></span>PostgreSQL (业务数据)</li>
              <li className="flex items-center"><span className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></span>Redis (缓存/会话)</li>
              <li className="flex items-center"><span className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></span>Vector DB (SKU 匹配)</li>
            </ul>
          </div>

          {/* Integration */}
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
            <div className="flex items-center gap-3 mb-4 text-purple-400">
              <Cloud className="h-6 w-6" />
              <h3 className="font-bold text-lg">
                {lang === 'en' ? 'External integrations' : '外部集成'}
              </h3>
            </div>
            <ul className="space-y-2 text-slate-300 text-sm">
              <li className="flex items-center"><span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>NetSuite SuiteTalk API</li>
              <li className="flex items-center"><span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>PEPPOL Access Point</li>
              <li className="flex items-center"><span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>Twilio / Meta API</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;