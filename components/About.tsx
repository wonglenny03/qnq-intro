"use client";

import React from 'react';
import { Target, AlertTriangle, TrendingUp } from 'lucide-react';
import { useLanguage } from './LanguageProvider';

const About: React.FC = () => {
  const { lang } = useLanguage();
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">
            {lang === 'en' ? 'About QNQ & challenges' : '关于 QNQ 与挑战'}
          </h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {lang === 'en'
              ? 'Digital bottlenecks in traditional wholesale'
              : '传统批发业务的数字化瓶颈'}
          </p>
          <p className="mt-4 max-w-2xl text-xl text-slate-500 mx-auto">
            {lang === 'en'
              ? 'QNQ focuses on fresh produce wholesale and cold-chain logistics. With thousands of small, frequent orders a day, manual processing can no longer keep up with business growth.'
              : 'QNQ 深耕蔬果批发与冷链物流领域。面对每日数千笔的高频小额订单，传统的人工处理模式已无法满足业务扩展需求。'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="relative p-8 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-lg transition-shadow">
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow-md border border-slate-100">
              <Target className="h-8 w-8 text-blue-500" />
            </div>
            <h3 className="mt-8 text-xl font-bold text-slate-900 text-center">
              {lang === 'en' ? 'Business context' : '业务场景'}
            </h3>
            <p className="mt-4 text-slate-600 text-center">
              {lang === 'en'
                ? 'Serving hundreds of F&B and retail customers island-wide. Customers place orders in unstructured ways (photos, WhatsApp text/voice) with very short lead times (order today, deliver tomorrow).'
                : '服务于全岛数百家餐饮客户与零售商。客户习惯非结构化下单方式（手写拍照、WhatsApp 语音或文字），需求时效性极高（今日下单，明日送达）。'}
            </p>
          </div>

          <div className="relative p-8 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-lg transition-shadow">
             <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow-md border border-slate-100">
              <AlertTriangle className="h-8 w-8 text-orange-500" />
            </div>
            <h3 className="mt-8 text-xl font-bold text-slate-900 text-center">
              {lang === 'en' ? 'Current pain points' : '当前痛点'}
            </h3>
            <p className="mt-4 text-slate-600 text-center">
              {lang === 'en'
                ? '90% of orders are retyped from WhatsApp into ERP by hand, which is slow and error-prone. Delayed invoicing makes reconciliation hard and stretches DSO, increasing credit risk.'
                : '90% 的订单依赖人工从 WhatsApp 搬运至 ERP，错误率高且耗时。发票寄送滞后，导致对账困难，客户付款周期（DSO）延长，信用风险难以管控。'}
            </p>
          </div>

          <div className="relative p-8 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-lg transition-shadow">
             <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow-md border border-slate-100">
              <TrendingUp className="h-8 w-8 text-emerald-500" />
            </div>
            <h3 className="mt-8 text-xl font-bold text-slate-900 text-center">
              {lang === 'en' ? 'Transformation goals' : '转型目标'}
            </h3>
            <p className="mt-4 text-slate-600 text-center">
              {lang === 'en'
                ? 'Build a “no-touch” order process. From customer messages to warehouse pick tickets, everything is automated, with InvoiceNow accelerating collections and improving cash flow.'
                : '构建 \"No-Touch\" 订单流程。从客户发消息到仓库出库单生成，实现全链路自动化。并通过 InvoiceNow 加速资金回笼，提升现金流健康度。'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;