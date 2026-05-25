import React from 'react';
import { ArrowRight, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { products } from '../data/products'; // تم استيراد المنتجات

const Hero: React.FC = () => {
  // جلب منتجات متنوعة من القائمة
  const shoe = products.find(p => p.name.includes('Running Shoes')) || products[0];
  const watch = products.find(p => p.name.includes('Watch')) || products[1];
  const shorts = products.find(p => p.name.includes('Shorts')) || products[2];
  const buds = products.find(p => p.name.includes('Earbuds')) || products[3];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-orange-500 via-orange-600 to-pink-500 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0L60 30L30 60L0 30Z' fill='%23ffffff' fill-opacity='0.4'/%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px'
        }} />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-pink-300/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-yellow-300/20 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2s' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-right">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6 animate-fade-in-up">
              <Zap className="w-4 h-4 text-yellow-300" />
              <span className="text-white text-sm font-medium">خصم يصل إلى 30% على جميع المنتجات</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <span className="block">انطلق</span>
              <span className="block text-yellow-300">بقوة أكبر</span>
            </h1>

            <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-lg mx-auto lg:mx-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              اكتشف أفضل المعدات والأزياء الرياضية للجري. تسوق الآن واحصل على تجربة تسوق استثنائية مع توصيل مجاني للطلبات فوق 1000 جنيه.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <Link to="/products" className="inline-flex items-center justify-center gap-2 bg-white text-orange-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-yellow-300 hover:text-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                تسوق الآن <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/offers" className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-orange-600 transition-all duration-300">
                تصفح العروض
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/20 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <div className="text-center"><div className="text-3xl font-extrabold text-white">500+</div><div className="text-white/70 text-sm">منتج متوفر</div></div>
              <div className="text-center"><div className="text-3xl font-extrabold text-white">10K+</div><div className="text-white/70 text-sm">عميل سعيد</div></div>
              <div className="text-center"><div className="text-3xl font-extrabold text-white">4.9</div><div className="text-white/70 text-sm">تقييم</div></div>
            </div>
          </div>

          {/* Hero Image / Visual */}
          <div className="relative hidden lg:block h-[500px]">
            <div className="relative w-full h-full">
              {/* Main Product */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center animate-float">
                <div className="w-56 h-56 bg-white rounded-full flex items-center justify-center shadow-2xl overflow-hidden">
                  <img src={shoe.imageUrl} alt={shoe.name} className="w-full h-full object-cover" onError={(e) => { e.currentTarget.src = 'https://via.placeholder.com/150'; }} />
                </div>
              </div>

              {/* Floating Product Cards - توزيع جديد ومتباعد */}
              <div className="absolute top-0 right-0 bg-white rounded-2xl p-4 shadow-xl animate-float" style={{ animationDelay: '0.5s' }}>
                <img src={watch.imageUrl} alt={watch.name} className="w-16 h-16 object-cover rounded-xl mb-2" onError={(e) => { e.currentTarget.src = 'https://via.placeholder.com/150'; }} />
                <div className="text-xs font-bold text-slate-700 truncate w-16">{watch.name.substring(0, 10)}</div>
                <div className="text-orange-500 font-bold">{watch.price} $</div>
              </div>

              <div className="absolute bottom-0 left-0 bg-white rounded-2xl p-4 shadow-xl animate-float" style={{ animationDelay: '1s' }}>
                <img src={buds.imageUrl} alt={buds.name} className="w-16 h-16 object-cover rounded-xl mb-2" onError={(e) => { e.currentTarget.src = 'https://via.placeholder.com/150'; }} />
                <div className="text-xs font-bold text-slate-700 truncate w-16">{buds.name.substring(0, 10)}</div>
                <div className="text-orange-500 font-bold">{buds.price} $</div>
              </div>

              <div className="absolute top-10 left-10 bg-white rounded-2xl p-4 shadow-xl animate-float" style={{ animationDelay: '1.5s' }}>
                <img src={shorts.imageUrl} alt={shorts.name} className="w-14 h-14 object-cover rounded-xl mb-2" onError={(e) => { e.currentTarget.src = 'https://via.placeholder.com/150'; }} />
                <div className="text-xs font-bold text-slate-700 truncate w-14">{shorts.name.substring(0, 10)}</div>
                <div className="text-orange-500 font-bold">{shorts.price} $</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" className="w-full h-auto" preserveAspectRatio="none">
          <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H0Z" className="fill-white dark:fill-slate-900" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;