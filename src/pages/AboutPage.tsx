import React from 'react';
import { ShieldCheck, Truck, Clock, Trophy } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white pb-16" dir="rtl">
      
      {/* 1. قسم الـ Hero الترحيبي */}
      <div className="relative overflow-hidden bg-gradient-to-b from-orange-500/10 to-transparent py-20 text-center px-4">
        <div className="max-w-3xl mx-auto animate-fade-in">
          <span className="px-3 py-1 bg-orange-500/10 text-orange-500 rounded-full text-sm font-bold">
            قصتنا وشغفنا
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold mt-4 mb-6 tracking-tight">
            نحن هنا لنمكّنك من <span className="text-orange-500">الركض أسرع</span> والوصول أبعد
          </h1>
          <p className="text-base md:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            في <span className="font-bold text-orange-500">Running Shop</span>، لسنا مجرد متجر أحذية عادي؛ نحن رفيقك في كل خطوة وميل تقطعه نحو تحقيق أهدافك الرياضية.
          </p>
        </div>
      </div>

      {/* 2. قسم مميزات المتجر (الـ Cards) */}
      <div className="container mx-auto px-4 max-w-5xl mt-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* ميزة 1 */}
          <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow text-center">
            <div className="w-12 h-12 bg-orange-500/10 text-orange-500 rounded-xl flex items-center justify-center mx-auto mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold mb-2">منتجات أصلية 100%</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              نوفر لك أجود أنواع الأحذية والمعدات الرياضية من أشهر الماركات العالمية الموثوقة.
            </p>
          </div>

          {/* ميزة 2 */}
          <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow text-center">
            <div className="w-12 h-12 bg-orange-500/10 text-orange-500 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Truck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold mb-2">شحن سريع وآمن</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              نضمن وصول طلبك حتى باب بيتك بأسرع وقت ممكن وبأعلى معايير الأمان والسلامة.
            </p>
          </div>

          {/* ميزة 3 */}
          <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow text-center">
            <div className="w-12 h-12 bg-orange-500/10 text-orange-500 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold mb-2">دعم متواصل 24/7</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              فريق خدمة العملاء لدينا مستعد دائماً للإجابة على استفساراتك ومساعدتك في اختيار حذائك المثالي.
            </p>
          </div>

        </div>
      </div>

      {/* 3. قسم الرؤية والرسالة */}
      <div className="container mx-auto px-4 max-w-4xl mt-16">
        <div className="bg-white dark:bg-slate-900/40 p-8 md:p-10 rounded-3xl border border-slate-100 dark:border-slate-800 flex flex-col md:flex-row items-center gap-8">
          <div className="w-16 h-16 bg-orange-500 text-white rounded-2xl flex items-center justify-center flex-shrink-0 text-3xl shadow-lg shadow-orange-500/20">
            <Trophy className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-xl font-bold mb-3">رؤيتنا وهدفنا الأساسي</h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed">
              نطمح أن نكون الوجهة الأولى والملهمة لكل رياضي في الوطن العربي، سواء كنت مبتدئاً يخطو خطواته الأولى في عالم المشي، أو محترفاً يستعد لسباق الماراثون القادم. نحن نهتم بكل تفاصيل راحتك وأدائك الرياضي.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};

export default AboutPage;