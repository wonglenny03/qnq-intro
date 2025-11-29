"use client";

import React from 'react';
import { Clock, TrendingDown, Zap, ShieldCheck } from 'lucide-react';
import { useLanguage } from './LanguageProvider';

const createStats = (lang: 'en' | 'zh') => [
  {
    label: lang === 'en' ? 'Order processing efficiency' : '订单处理效率',
    value: '+70%',
    icon: Zap,
    color: 'text-yellow-600',
  },
  {
    label: lang === 'en' ? 'Manual entry reduction' : '人工输入减少',
    value: '-90%',
    icon: TrendingDown,
    color: 'text-green-600',
  },
  {
    label: lang === 'en' ? 'Faster cash collection' : '回款速度提升',
    value: '+30%',
    icon: Clock,
    color: 'text-blue-600',
  },
  {
    label: lang === 'en' ? 'Order accuracy' : '订单准确率',
    value: '99.9%',
    icon: ShieldCheck,
    color: 'text-purple-600',
  },
];

const ValueProps: React.FC = () => {
  const { lang } = useLanguage();
  const stats = createStats(lang);
  return (
    <section className="py-12 bg-blue-50 border-y border-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center p-4">
              <stat.icon className={`h-8 w-8 mb-3 ${stat.color}`} />
              <dt className="order-2 mt-2 text-lg leading-6 font-medium text-slate-500">
                {stat.label}
              </dt>
              <dd className="order-1 text-4xl font-extrabold text-slate-900">
                {stat.value}
              </dd>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValueProps;