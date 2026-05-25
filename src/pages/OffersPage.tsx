import React from 'react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products'; // استيراد المنتجات مباشرة

const OffersPage: React.FC = () => {
  // تصفية المنتجات التي تكون فيها isSale تساوي true
  const saleProducts = products.filter((product) => product.isSale === true);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">العروض والخصومات الحصرية</h1>
        <p className="text-slate-600">لا تفوت فرصة الحصول على أفضل منتجات الجري بأسعار مخفضة!</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {saleProducts.length > 0 ? (
          saleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p className="col-span-full text-center py-10 text-slate-500">
            لا توجد عروض حالياً، تابعنا قريباً!
          </p>
        )}
      </div>
    </div>
  );
};

export default OffersPage;