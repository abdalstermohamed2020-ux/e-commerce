import React from 'react';
import { Star, ShoppingCart, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

// تعريف نوع البيانات المرن ليتوافق مع الـ API ومع السلة دون مشاكل
interface ProductCardProps {
  product: {
    id: number;
    title?: string;       // من الـ API
    name?: string;        // من الداتا القديمة
    price: number;
    description?: string;
    category: string;
    image?: string;       // رابط الصورة من الـ API
    imageUrl?: string;    // رابط الصورة القديم
    rating?: number | { rate: number; count: number }; // مرونة في قراءة التقييم
    isNew?: boolean;
    isSale?: boolean;
    originalPrice?: number;
  };
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem } = useCart();
  const navigate = useNavigate();

  // استخراج الاسم والصورة بذكاء بناءً على مصدر البيانات
  const productName = product.title || product.name || 'منتج مميز';
  const productImage = product.image || product.imageUrl || '';
  
  // استخراج قيمة التقييم الرقمية لضمان عدم حدوث خطأ Objects are not valid as a React child
  // تم تحويلها بقوة إلى رقم (Number) للتأكد من أنها لن تسبب أي خطأ في العرض
  let productRating = 4.5;
  if (typeof product.rating === 'number') {
    productRating = product.rating;
  } else if (typeof product.rating === 'object' && product.rating !== null && 'rate' in product.rating) {
    productRating = product.rating.rate;
  }

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    // تحضير داتا نظيفة وموحدة لإرسالها لـ context السلة لتجنب ضرب الأنواع
    const productToCart = {
      id: product.id,
      name: productName,
      price: product.price,
      imageUrl: productImage,
      category: product.category
    };
    
    addItem(productToCart as any);
  };

  return (
    <div 
      onClick={() => navigate(`/product/${product.id}`)}
      className="group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col h-full justify-between cursor-pointer"
    >
      
      {/* Image Container */}
      <div className="relative aspect-square bg-white dark:bg-slate-700 overflow-hidden p-6 flex items-center justify-center border-b border-slate-100 dark:border-slate-800">
        
        {/* عرض الصورة الحقيقية إذا وجدت، وإلا يعرض خلفية بديلة */}
        {productImage ? (
          <img 
            src={productImage} 
            alt={productName}
            className="max-h-full max-w-full object-contain transform group-hover:scale-105 transition-transform duration-500 Mix-blend-multiply dark:mix-blend-normal"
            loading="lazy"
          />
        ) : (
          <div className="text-6xl text-slate-300">📦</div>
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
          {product.isNew && (
            <span className="px-3 py-1 bg-green-500 text-white text-xs font-bold rounded-full">
              جديد
            </span>
          )}
          {(product.isSale) && (
            <span className="px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-full">
              تخفيض
            </span>
          )}
        </div>

        {/* Quick Add Button (Desktop) */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
          <button
            onClick={handleAddToCart}
            className="flex items-center gap-2 bg-white text-orange-600 px-6 py-3 rounded-xl font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 hover:bg-orange-500 hover:text-white shadow-lg"
          >
            <Plus className="w-5 h-5" />
            أضف للسلة
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex-grow flex flex-col justify-between">
        <div>
          {/* Category */}
          <div className="text-xs text-orange-500 font-medium mb-1 uppercase tracking-wider">
            {product.category}
          </div>

          {/* Name */}
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2 line-clamp-2 h-10" title={productName}>
            {productName}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${
                  i < Math.floor(productRating)
                    ? 'text-yellow-400 fill-yellow-400'
                    : 'text-slate-300 dark:text-slate-600'
                }`}
              />
            ))}
            <span className="text-xs text-slate-500 dark:text-slate-400 mr-1.5 pt-0.5">
              ({productRating.toFixed(1)})
            </span>
          </div>
        </div>

        {/* Price & Mobile Add Button */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-lg font-extrabold text-orange-600 dark:text-orange-400">
              {product.price.toFixed(2)} $
            </span>
            {product.originalPrice && (
              <span className="text-xs text-slate-400 line-through">
                {product.originalPrice.toFixed(2)} $
              </span>
            )}
          </div>

          {/* Mobile Add Button (Mobile Only) */}
          <div className="lg:hidden">
            <button
              onClick={handleAddToCart}
              className="w-full flex items-center justify-center gap-2 bg-orange-500 text-white py-2.5 rounded-xl text-sm font-bold hover:bg-orange-600 transition-colors"
            >
              <ShoppingCart className="w-4 h-4" />
              أضف للسلة
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};

export default ProductCard;