import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="p-10 bg-blue-600 text-white">
              <h3 className="text-2xl font-bold mb-4">预约 POC 演示</h3>
              <p className="mb-8 text-blue-100">
                有兴趣为您的企业实施类似的自动化方案？填写表格，我们的技术顾问将在 24 小时内联系您。
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Phone className="h-5 w-5 mr-3 text-blue-200" />
                  <span>+65 6789 1234</span>
                </div>
                <div className="flex items-center">
                  <Mail className="h-5 w-5 mr-3 text-blue-200" />
                  <span>poc-team@qnq.sg</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 mr-3 text-blue-200" />
                  <span>Singapore, Pasir Panjang Distripark</span>
                </div>
              </div>
            </div>
            
            <div className="p-10">
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700">姓名</label>
                  <input type="text" id="name" className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-slate-50 px-4 py-2" placeholder="John Doe" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700">企业邮箱</label>
                  <input type="email" id="email" className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-slate-50 px-4 py-2" placeholder="john@company.com" />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700">需求描述</label>
                  <textarea id="message" rows={3} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-slate-50 px-4 py-2" placeholder="我们目前遇到 WhatsApp 订单处理瓶颈..."></textarea>
                </div>
                <button type="button" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 transition-colors">
                  提交申请
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;