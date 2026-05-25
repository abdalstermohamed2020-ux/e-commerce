import React from 'react';
import Hero from '../components/Hero';
import ProductGrid from '../components/ProductGrid';
import Categories from '../components/Categories';

const HomePage: React.FC = () => {
  return (
    <div>
      <Hero />
      <Categories />
      <ProductGrid />

      {/* Features Section */}
      <section className="py-16 sm:py-20 bg-white dark:bg-slate-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
              لماذا تختار Running Shop؟
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              نقدم لك تجربة تسوق استثنائية مع ضمان الجودة والسرعة في التوصيل
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: '🚚',
                title: 'توصيل مجاني',
                description: 'لجميع الطلبات فوق 1000 جنيه'
              },
              {
                icon: '🔄',
                title: 'إرجاع سهل',
                description: 'خلال 30 يوم من الشراء'
              },
              {
                icon: '🔒',
                title: 'دفع آمن',
                description: 'مع أكبر بوابات الدفع'
              },
              {
                icon: '💬',
                title: 'دعم فني',
                description: 'متاح 24/7 عبر المحادثة'
              }
            ].map((feature, index) => (
              <div
                key={index}
                className="text-center p-6 bg-slate-50 dark:bg-slate-700 rounded-2xl animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-300">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 sm:py-20 bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
              ماذا يقول عملاؤنا
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              آلاف العملاء السعداء يثقون بنا
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'أحمد محمد',
                role: 'عداء محترف',
                content: 'منتجات ممتازة وجودة عالية. شحن سريع وخدمة عملاء رائعة!',
                avatar: '👨'
              },
              {
                name: 'سارة العلي',
                role: 'متدربة رياضية',
                content: 'وجدت كل ما أحتاجه في مكان واحد. الأسعار منافسة جداً.',
                avatar: '👩'
              },
              {
                name: 'خالد الرشيد',
                role: 'مدرب لياقة',
                content: 'أفضل متجر للرياضة على الإنترنت. أنصح به بشدة.',
                avatar: '👨‍🦱'
              }
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-md animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center text-3xl">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  "{testimonial.content}"
                </p>
                <div className="flex gap-1 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400">⭐</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;