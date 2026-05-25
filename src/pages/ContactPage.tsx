import React, { useState } from 'react';
import { Mail, Phone, MapPin, MessageCircle, ArrowLeft, ChevronDown } from 'lucide-react';

const ContactPage: React.FC = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white pb-16" dir="rtl">
      
      {/* 1. رأس الصفحة (Header) */}
      <div className="bg-gradient-to-b from-orange-500/10 to-transparent py-16 text-center px-4">
        <span className="inline-block px-3 py-1 bg-orange-500/10 text-orange-500 rounded-full text-xs font-bold mb-3">دائماً في خدمتك</span>
        <h1 className="text-4xl font-extrabold mb-4 tracking-tight">ابقى على تواصل</h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
          نحن هنا للإجابة على جميع استفساراتك ومساعدتك في اختيار ما يناسبك. اختر الطريقة التي تفضلها للتواصل معنا.
        </p>
      </div>

      <div className="container mx-auto px-4 max-w-6xl -mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* 2. قسم المحادثة الفورية (البديل الشيك) */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-xl flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 bg-orange-500 text-white rounded-full flex items-center justify-center shadow-lg shadow-orange-500/20 mb-6 animate-pulse">
                <MessageCircle className="w-10 h-10" />
            </div>
            
            <h2 className="text-2xl font-bold mb-3 text-slate-900 dark:text-white">المحادثة المباشرة</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-sm mb-8 leading-relaxed">
              تحدث مع فريق الدعم لدينا فوراً! متوسط وقت الرد لا يتجاوز دقيقتين. نحن متواجدون الآن.
            </p>

            <button 
              onClick={() => setIsChatOpen(true)}
              className="bg-slate-900 dark:bg-white text-white dark:text-slate-950 px-12 py-4 rounded-full font-bold text-lg hover:opacity-90 transition-opacity flex items-center gap-2 group"
            >
              ابدأ المحادثة الآن
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            </button>
          </div>

          {/* 3. كروت المعلومات */}
          <div className="space-y-4">
            <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-5 hover:border-orange-500/20 transition-colors">
              <div className="w-14 h-14 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center flex-shrink-0 border border-slate-100 dark:border-slate-700">
                <Phone className="w-7 h-7 text-slate-500 dark:text-slate-400" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-500 dark:text-slate-400">اتصل بنا</h3>
                <p className="font-bold text-lg tracking-wider text-left" dir="ltr">+20 123 456 7890</p>
              </div>
            </div>

            <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-5 hover:border-orange-500/20 transition-colors">
              <div className="w-14 h-14 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center flex-shrink-0 border border-slate-100 dark:border-slate-700">
                <Mail className="w-7 h-7 text-slate-500 dark:text-slate-400" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-500 dark:text-slate-400">البريد الإلكتروني</h3>
                <p className="font-bold text-lg">support@runningshop.com</p>
              </div>
            </div>

            <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-5 hover:border-orange-500/20 transition-colors">
              <div className="w-14 h-14 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center flex-shrink-0 border border-slate-100 dark:border-slate-700">
                <MapPin className="w-7 h-7 text-slate-500 dark:text-slate-400" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-500 dark:text-slate-400">المقر الرئيسي</h3>
                <p className="font-bold text-lg">القاهرة، مصر</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* 4. نافذة المحادثة الذكية */}
      {isChatOpen && (
        <div className="fixed bottom-6 left-6 w-96 h-[30rem] bg-white dark:bg-slate-900 rounded-3xl shadow-2xl z-50 border border-slate-100 dark:border-slate-800 overflow-hidden flex flex-col animate-slide-up" dir="rtl">
          {/* الـ Header الخاص بالشات وفيه زر السهم للإغلاق */}
          <div className="p-5 bg-slate-950 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center font-bold">
                R
              </div>
              <div>
                <h4 className="font-bold text-sm">عمرو من فريق الدعم</h4>
                <p className="text-xs text-green-400">متواجد الآن</p>
              </div>
            </div>
            {/* زرار السهم لأسفل لإخفاء الشات */}
            <button 
              onClick={() => setIsChatOpen(false)} 
              className="p-1.5 hover:bg-slate-800 rounded-full transition-colors text-slate-400 hover:text-white"
              title="إغلاق المحادثة"
            >
              <ChevronDown className="w-6 h-6" />
            </button>
          </div>
          
          {/* جسم المحادثة */}
          <div className="flex-1 p-5 bg-slate-50 dark:bg-slate-950 overflow-y-auto">
             <div className="flex justify-start mb-4">
                <p className="bg-slate-200 dark:bg-slate-800 p-4 rounded-3xl rounded-tr-none max-w-xs text-sm leading-relaxed text-slate-900 dark:text-slate-100">
                   مرحباً بك! عمرو معك. كيف يمكنني مساعدتك في اختيار حذائك الرياضي اليوم؟
                </p>
             </div>
          </div>
          
          {/* منقطة الكتابة */}
          <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
             <input type="text" placeholder="اكتب رسالتك..." className="flex-1 p-3.5 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:outline-none focus:border-orange-500 transition-colors text-sm text-slate-900 dark:text-white" />
             <button className="w-12 h-12 bg-orange-500 text-white rounded-full flex items-center justify-center shadow hover:bg-orange-600 transition flex-shrink-0">
                <ArrowLeft className="w-5 h-5" />
             </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default ContactPage;