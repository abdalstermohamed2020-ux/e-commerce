import React from 'react';
import { Footprints, Shirt, Backpack, Watch, Apple, Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { categories } from '../data/products';

const Categories: React.FC = () => {
  const iconMap: Record<string, React.ReactNode> = {
    Footprints: <Footprints className="w-8 h-8" />,
    Shirt: <Shirt className="w-8 h-8" />,
    Backpack: <Backpack className="w-8 h-8" />,
    Watch: <Watch className="w-8 h-8" />,
    Apple: <Apple className="w-8 h-8" />,
    Heart: <Heart className="w-8 h-8" />
  };

  return (
    <section className="py-16 sm:py-20 bg-white dark:bg-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
            تسوق حسب الفئة
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            استكشف مجموعتنا الواسعة من المنتجات الرياضية المصممة خصيصاً للعدائين
          </p>
        </div>

        {/* Categories Grid - التعديل هنا: استخدام Flex للتحكم الأفضل في التوسيط */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
          {categories.map((category, index) => (
            <Link
              key={category.id}
              to={`/products?category=${category.id}`}
              className="group relative bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-700 dark:to-slate-800 rounded-2xl p-6 text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-2 animate-fade-in-up w-[calc(50%-1rem)] sm:w-40"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center text-white transform group-hover:scale-110 transition-transform duration-300">
                {iconMap[category.icon]}
              </div>

              {/* Name */}
              <h3 className="font-bold text-slate-900 dark:text-white mb-2 group-hover:text-orange-500 transition-colors">
                {category.name}
              </h3>

              {/* Arrow */}
              <div className="opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                <ArrowRight className="w-5 h-5 mx-auto text-orange-500" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;