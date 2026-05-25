import React, { useState, useEffect } from 'react';
import { ArrowRight, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductCard from './ProductCard';
// استيراد المنتجات من ملفك المحلي
import { products as localProducts } from '../data/products';

const ProductGrid: React.FC = () => {
  // نقوم باختيار منتج واحد من كل فئة لضمان التنوع (مثال: أول منتج من كل تصنيف)
  const [products, setProducts] = useState(
    [
      localProducts.find(p => p.category === 'shoes')!,
      localProducts.find(p => p.category === 'apparel')!,
      localProducts.find(p => p.category === 'accessories')!,
      localProducts.find(p => p.category === 'electronics')!
    ].filter(Boolean) // للتأكد من عدم وجود قيم فارغة
  );
  
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <section className="py-16 sm:py-20 bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-12 gap-4">
          <div className="text-center sm:text-right">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-2">
              المنتجات المميزة
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              اكتشف أفضل العروض والمنتجات المتنوعة والجديدة
            </p>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-orange-500 hover:text-orange-600 font-bold transition-colors group"
          >
            عرض الكل
            <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* حالة التحميل (Loading State) */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-12">
            <Loader2 className="w-10 h-10 text-orange-500 animate-spin mb-4" />
            <p className="text-slate-500 dark:text-slate-400 text-sm">جاري تحميل المنتجات...</p>
          </div>
        )}

        {/* حالة الخطأ (Error State) */}
        {error && (
          <div className="text-center py-12">
            <p className="text-red-500 font-medium">عذراً: {error}</p>
          </div>
        )}

        {/* Products Grid */}
        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <div
                key={product.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* تم تمرير المنتج المحلي مباشرة */}
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductGrid;