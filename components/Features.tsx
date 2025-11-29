"use client";

import React from 'react';
import { MessageSquare, Mail, Database, FileText, CreditCard } from 'lucide-react';
import { Feature } from '../types';
import { useLanguage } from './LanguageProvider';

const createFeatures = (lang: 'en' | 'zh'): Feature[] => {
  if (lang === 'en') {
    return [
      {
        title: 'WhatsApp order automation',
        description:
          'Integrated with WhatsApp Business API. NLP understands free-text like "10kg carrots" and maps to SKUs, auto-creating sales orders.',
        icon: MessageSquare,
      },
      {
        title: 'Email OCR engine',
        description:
          'For B2B purchase orders (PDF/Excel), OCR extracts line items, ship-to addresses and PO numbers, cutting manual entry by 95%.',
        icon: Mail,
      },
      {
        title: 'NetSuite bi-directional sync',
        description:
          'Real-time integration with Oracle NetSuite ERP. Automatically creates Sales Orders and Invoices and syncs inventory and shipment status.',
        icon: Database,
      },
      {
        title: 'PEPPOL e-invoicing',
        description:
          'Push invoices directly to customer finance systems via InvoiceNow network, compliant with IRAS requirements and grant-ready.',
        icon: FileText,
      },
      {
        title: 'Smart credit control',
        description:
          'Based on live AR aging. Blocks new orders for over-limit or overdue customers and triggers automated reminders.',
        icon: CreditCard,
      },
    ];
  }
  return [
    {
      title: 'WhatsApp 自动下单',
      description:
        '集成 WhatsApp Business API。利用 NLP 识别非结构化文本（如 "10kg carrots"），自动匹配系统 SKU 并生成销售订单。',
      icon: MessageSquare,
    },
    {
      title: 'Email OCR 引擎',
      description:
        '针对 B2B 采购单（PDF/Excel），通过 OCR 技术自动提取表格行项目、收货地址与 PO 编号，减少人工录入 95%。',
      icon: Mail,
    },
    {
      title: 'NetSuite 双向同步',
      description:
        '与 Oracle NetSuite ERP 实时集成。自动创建 Sales Order、Customer Invoice，并回传库存状态与发货通知。',
      icon: Database,
    },
    {
      title: 'PEPPOL 电子发票',
      description:
        '通过接入点直接将发票推送至客户的财务系统（InvoiceNow 网络）。符合 IRAS 规范，支持政府补助申报。',
      icon: FileText,
    },
    {
      title: '智能信用风控',
      description:
        '基于实时账龄分析（AR Aging）。当客户信用额度不足或有逾期发票时，系统自动拦截新订单并触发催款提醒。',
      icon: CreditCard,
    },
  ];
};

const Features: React.FC = () => {
  const { lang } = useLanguage();
  const features = createFeatures(lang);
  return (
    <section id="modules" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">
            {lang === 'en' ? 'Core feature modules' : '核心功能模块'}
          </h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {lang === 'en'
              ? 'End-to-end O2C automation'
              : '全链路 O2C 自动化解决方案'}
          </p>
        </div>

        <div className="space-y-12">
          {features.map((feature, index) => (
            <div key={feature.title} className={`flex flex-col lg:flex-row gap-10 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-4">
                  <span className="p-3 rounded-lg bg-blue-600 text-white shadow-lg">
                    <feature.icon className="h-6 w-6" />
                  </span>
                  <h3 className="text-2xl font-bold text-slate-900">{feature.title}</h3>
                </div>
                <p className="text-lg text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
                <ul className="mt-6 space-y-3">
                  <li className="flex items-start">
                    <div className="flex-shrink-0 h-6 w-6 rounded-full border-2 border-blue-600 flex items-center justify-center mr-3">
                      <span className="h-2 w-2 rounded-full bg-blue-600"></span>
                    </div>
                    <span className="text-slate-600">减少 90% 人工录单时间</span>
                  </li>
                   <li className="flex items-start">
                    <div className="flex-shrink-0 h-6 w-6 rounded-full border-2 border-blue-600 flex items-center justify-center mr-3">
                      <span className="h-2 w-2 rounded-full bg-blue-600"></span>
                    </div>
                    <span className="text-slate-600">7x24 小时自动响应</span>
                  </li>
                </ul>
              </div>
              
              <div className="flex-1 w-full">
                <div className="rounded-xl overflow-hidden shadow-2xl border border-slate-200 bg-white group">
                  {/* Simulated Interface Screenshot using Placeholder with styling */}
                  <div className="relative aspect-video bg-slate-100 overflow-hidden">
                    <img 
                      src={`https://picsum.photos/seed/${index + 100}/800/450`} 
                      alt={feature.title} 
                      className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent flex items-end p-6">
                        <div className="bg-white/95 backdrop-blur rounded-lg p-3 shadow-lg border border-slate-200 max-w-sm">
                            <div className="text-xs font-bold text-blue-600 uppercase mb-1">
                              {lang === 'en' ? 'System Interface' : '系统界面'}
                            </div>
                            <div className="text-sm font-medium text-slate-800">
                              {lang === 'en' ? 'Module demo: ' : '模块演示: '}
                              {feature.title}
                            </div>
                        </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;