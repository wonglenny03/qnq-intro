"use client";

import React, { useState } from 'react';
import { Send, Cpu, ArrowRight } from 'lucide-react';
import { ParsedItem } from '../types';
import { useLanguage } from './LanguageProvider';

const Demo: React.FC = () => {
  const { lang } = useLanguage();
  const [input, setInput] = useState("Hi QNQ, please send 10kg broccoli and 5 boxes of tomato for tomorrow delivery.");
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<ParsedItem[] | null>(null);

  const handleSimulate = () => {
    setIsProcessing(true);
    setResult(null);

    // Simulate API delay
    setTimeout(() => {
      // Mock parsing logic based on keywords in the simulated input
      // In a real app, this would call the Gemini API
      const mockResult: ParsedItem[] = [
        { sku: 'VEG-BRO-001', description: 'Fresh Broccoli', qty: 10, unit: 'KG', confidence: 0.98 },
        { sku: 'VEG-TOM-BOX', description: 'Roma Tomatoes (Box)', qty: 5, unit: 'BOX', confidence: 0.95 },
      ];
      setResult(mockResult);
      setIsProcessing(false);
    }, 1500);
  };

  return (
    <section id="demo" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-slate-900">
            {lang === 'en' ? 'Intelligent parsing demo' : '智能解析引擎演示'}
          </h2>
          <p className="mt-4 text-xl text-slate-500">
            {lang === 'en'
              ? 'Simulate how WhatsApp orders are parsed automatically'
              : '模拟 WhatsApp 订单自动解析过程'}
          </p>
        </div>

        <div className="bg-slate-900 rounded-2xl shadow-2xl overflow-hidden max-w-4xl mx-auto flex flex-col md:flex-row min-h-[400px]">
          
          {/* Input Panel */}
          <div className="flex-1 p-8 border-b md:border-b-0 md:border-r border-slate-700 flex flex-col">
            <label className="block text-sm font-medium text-slate-300 mb-2">
              {lang === 'en' ? 'Raw WhatsApp message' : 'WhatsApp 原始消息'}
            </label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full h-40 bg-slate-800 text-white rounded-lg p-4 focus:ring-2 focus:ring-blue-500 outline-none border border-slate-700 resize-none font-mono text-sm"
              placeholder={
                lang === 'en'
                  ? 'Type a sample order message here...'
                  : '在这里输入模拟订单...'
              }
            />
            <div className="mt-auto pt-6">
              <button
                onClick={handleSimulate}
                disabled={isProcessing}
                className={`w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white ${
                  isProcessing ? 'bg-blue-800 cursor-wait' : 'bg-blue-600 hover:bg-blue-700'
                }`}
              >
                {isProcessing ? (
                  <>
                    <Cpu className="animate-spin -ml-1 mr-3 h-5 w-5" />
                    {lang === 'en' ? 'Parsing…' : '解析中...'}
                  </>
                ) : (
                  <>
                    <Send className="-ml-1 mr-3 h-5 w-5" />
                    {lang === 'en' ? 'Send for parsing' : '发送解析请求'}
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Output Panel */}
          <div className="flex-1 p-8 bg-slate-800 flex flex-col">
            <label className="block text-sm font-medium text-slate-300 mb-2">
              {lang === 'en'
                ? 'Parsed result (JSON object)'
                : '系统解析结果 (JSON Object)'}
            </label>
            <div className="flex-1 bg-black/30 rounded-lg p-4 font-mono text-sm overflow-auto border border-slate-700 relative">
              {!result && !isProcessing && (
                <div className="absolute inset-0 flex items-center justify-center text-slate-500">
                  {lang === 'en' ? 'Waiting for input…' : '等待输入...'}
                </div>
              )}
              {isProcessing && (
                <div className="space-y-3 animate-pulse">
                  <div className="h-4 bg-slate-700 rounded w-3/4"></div>
                  <div className="h-4 bg-slate-700 rounded w-1/2"></div>
                  <div className="h-4 bg-slate-700 rounded w-5/6"></div>
                </div>
              )}
              {result && (
                <div className="text-green-400">
                  <pre>{JSON.stringify({ 
                    status: "success", 
                    intent: "create_order",
                    items: result 
                  }, null, 2)}</pre>
                </div>
              )}
            </div>
            
            {result && (
              <div className="mt-4 p-3 bg-green-900/30 border border-green-800 rounded text-green-200 text-xs flex items-center">
                <ArrowRight className="h-4 w-4 mr-2" />
                {lang === 'en'
                  ? 'Ready to push into NetSuite (SO created)'
                  : '已准备好推送到 NetSuite (SO Created)'}
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Demo;