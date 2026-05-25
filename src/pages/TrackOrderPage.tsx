import React, { useState } from 'react';
import { Package, Truck, CheckCircle2, Search, MapPin, Clock } from 'lucide-react';

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (orderId.trim()) {
      setHasSearched(true);
    }
  };

  // خطوات تتبع الطلب (Line Map)
  const steps = [
    { id: 1, title: 'تم استلام الطلب', desc: 'تأكيد الطلب وجاري التجهيز', time: '10:30 ص', icon: Package, status: 'completed' },
    { id: 2, title: 'جاري التجهيز في المستودع', desc: 'تم فحص جودة المنتج وتغليفه', time: '01:15 م', icon: CheckCircle2, status: 'completed' },
    { id: 3, title: 'جاري التوصيل', desc: 'الشحنة مع مندوب شركة السير لخدمات الشحن', time: '04:00 م', icon: Truck, status: 'active' },
    { id: 4, title: 'تم التسليم', desc: 'تسليم الشحنة للعميل والدفع عند الاستلام', time: '--:--', icon: MapPin, status: 'upcoming' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white pb-16" dir="rtl">
      
      {/* 1. الرأس الترحيبي */}
      <div className="bg-gradient-to-b from-orange-500/10 to-transparent py-16 text-center px-4">
        <h1 className="text-4xl font-extrabold mb-4 tracking-tight">تتبع حالة طلبك</h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
          أدخل رقم الطلب الخاص بك لمتابعة خط سير الشحنة لحظة بلحظة حتى وصولها إلى باب بيتك.
        </p>
      </div>

      <div className="container mx-auto px-4 max-w-3xl -mt-8">
        
        {/* 2. بار البحث الشيك عن رقم الطلب */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xl mb-8">
          <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <input 
                type="text" 
                required
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                placeholder="أدخل رقم الطلب (مثال: #RS-9082)" 
                className="w-full p-4 pr-12 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 focus:outline-none focus:border-orange-500 transition-colors text-slate-900 dark:text-white font-mono"
              />
              <Search className="w-5 h-5 text-slate-400 absolute right-4 top-1/2 -translate-y-1/2" />
            </div>
            <button type="submit" className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-xl transition flex items-center justify-center gap-2 whitespace-nowrap">
              تتبع الآن
            </button>
          </form>
        </div>

        {/* 3. الـ Line Map (تظهر فقط بعد الضغط على تتبع) */}
        {hasSearched ? (
          <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-xl animate-fade-in">
            
            {/* تفاصيل سريعة عن الشحنة */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-100 dark:border-slate-800">
              <div>
                <span className="text-xs text-slate-400 block mb-1">رقم الشحنة</span>
                <span className="font-bold font-mono text-lg text-orange-500">{orderId}</span>
              </div>
              <div>
                <span className="text-xs text-slate-400 block mb-1">الموعد المتوقع للوصول</span>
                <span className="font-bold text-sm flex items-center gap-1.5"><Clock className="w-4 h-4 text-slate-400" /> غداً، خلال الفترة المسائية</span>
              </div>
            </div>

            {/* رسمة الخريطة الخطية (Timeline Line Map) */}
            <div className="relative pl-4 sm:pr-8 space-y-8 before:absolute before:top-2 before:bottom-2 before:right-[23px] sm:before:right-[31px] before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.id} className="relative flex items-start gap-6 group">
                    
                    {/* الدائرة أو الأيقونة الخاصة بالخطوة */}
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center z-10 border-4 transition-colors flex-shrink-0
                      ${step.status === 'completed' ? 'bg-orange-500 border-orange-100 dark:border-orange-950 text-white' : ''}
                      ${step.status === 'active' ? 'bg-white dark:bg-slate-900 border-orange-500 text-orange-500 animate-pulse' : ''}
                      ${step.status === 'upcoming' ? 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400' : ''}
                    `}>
                      <Icon className="w-5 h-5" />
                    </div>

                    {/* النصوص والوقت */}
                    <div className="flex-1 bg-slate-50 dark:bg-slate-800/30 p-4 rounded-2xl border border-slate-100/50 dark:border-slate-800/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <h3 className={`font-bold text-base ${step.status === 'upcoming' ? 'text-slate-400' : 'text-slate-900 dark:text-white'}`}>
                          {step.title}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {step.desc}
                        </p>
                      </div>
                      <span className="text-xs font-bold text-slate-400 font-mono bg-white dark:bg-slate-900 px-3 py-1 rounded-full border border-slate-100 dark:border-slate-800 h-fit w-fit">
                        {step.time}
                      </span>
                    </div>

                  </div>
                );
              })}
            </div>

          </div>
        ) : (
          /* حالة افتراضية تشجع على البحث */
          <div className="text-center py-12 text-slate-400">
            <Package className="w-16 h-16 mx-auto mb-3 opacity-30 text-slate-400" />
            <p className="text-sm">أدخل رقم طلبك أعلاه لعرض تفاصيل التتبع مباشرة.</p>
          </div>
        )}

      </div>
    </div>
  );
}