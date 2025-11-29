"use client";

import React from 'react';
import { useLanguage } from './LanguageProvider';

const ProcessFlow: React.FC = () => {
  const { lang } = useLanguage();
  return (
    <section id="flow" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-slate-900">
            {lang === 'en' ? 'Automated business flow' : '自动化业务流程图'}
          </h2>
          <p className="mt-4 text-xl text-slate-500">
            {lang === 'en'
              ? 'Closed-loop data flow from customer interaction to finance settlement'
              : '从客户交互到财务结算的闭环数据流'}
          </p>
        </div>

        <div className="w-full overflow-x-auto pb-8">
          <div className="min-w-[800px] bg-slate-50 p-8 rounded-2xl border border-slate-200 shadow-inner">
            <svg viewBox="0 0 800 250" className="w-full h-auto text-slate-800">
              <defs>
                <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                  <polygon points="0 0, 10 3.5, 0 7" fill="#64748b" />
                </marker>
              </defs>

              {/* Input Layer */}
              <g transform="translate(50, 50)">
                <rect x="0" y="0" width="120" height="60" rx="8" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
                <text x="60" y="25" textAnchor="middle" fontSize="12" fontWeight="bold">Input Sources</text>
                <text x="60" y="45" textAnchor="middle" fontSize="10" fill="#475569">WhatsApp / Email</text>
              </g>

              {/* Processing Layer */}
              <g transform="translate(250, 50)">
                <rect x="0" y="0" width="120" height="60" rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
                <text x="60" y="25" textAnchor="middle" fontSize="12" fontWeight="bold">AI Engine</text>
                <text x="60" y="45" textAnchor="middle" fontSize="10" fill="#475569">NLP / OCR / SKU Map</text>
              </g>

              {/* ERP Layer */}
              <g transform="translate(450, 50)">
                <rect x="0" y="0" width="120" height="60" rx="8" fill="#d1fae5" stroke="#059669" strokeWidth="2" />
                <text x="60" y="25" textAnchor="middle" fontSize="12" fontWeight="bold">NetSuite ERP</text>
                <text x="60" y="45" textAnchor="middle" fontSize="10" fill="#475569">Sales Order / Inv</text>
              </g>

              {/* Output Layer */}
              <g transform="translate(650, 50)">
                <rect x="0" y="0" width="120" height="60" rx="8" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="2" />
                <text x="60" y="25" textAnchor="middle" fontSize="12" fontWeight="bold">PEPPOL / InvoiceNow</text>
                <text x="60" y="45" textAnchor="middle" fontSize="10" fill="#475569">E-Invoice Delivery</text>
              </g>
              
              {/* Arrows */}
              <line x1="170" y1="80" x2="250" y2="80" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowhead)" />
              <line x1="370" y1="80" x2="450" y2="80" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowhead)" />
              <line x1="570" y1="80" x2="650" y2="80" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowhead)" />

              {/* Feedback Loop */}
              <path d="M 510 110 L 510 160 L 110 160 L 110 110" fill="none" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5,5" markerEnd="url(#arrowhead)" />
               <rect x="250" y="145" width="120" height="30" rx="4" fill="white" stroke="#cbd5e1" />
               <text x="310" y="164" textAnchor="middle" fontSize="10" fill="#64748b">Status Update (Webhook)</text>

            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessFlow;