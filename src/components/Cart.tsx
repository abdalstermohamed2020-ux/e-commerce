import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Cart: React.FC = () => {
  const { items, isCartOpen, closeCart, removeItem, updateQuantity, totalPrice } = useCart();
  const navigate = useNavigate();

  // تحديث الـ useEffect ليتحقق من imageUrl بدلاً من image
  useEffect(() => {
    const saved = localStorage.getItem('running-shop-cart');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // التحقق من وجود imageUrl في البيانات القديمة لتنظيف الـ Cache
        if (parsed.length > 0 && !parsed[0].product.imageUrl) {
          localStorage.removeItem('running-shop-cart');
          window.location.reload(); 
        }
      } catch (e) {
        console.error("Error parsing cart data", e);
      }
    }
  }, []);

  if (!isCartOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 animate-fade-in"
        onClick={closeCart}
      />

      {/* Cart Drawer */}
      <div className="fixed top-0 right-0 h-full w-full max-w-md bg-white dark:bg-slate-800 shadow-2xl z-50 animate-slide-in-right flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-6 h-6 text-orange-500" />
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">سلة التسوق</h2>
            <span className="px-2 py-1 bg-orange-500 text-white text-sm font-bold rounded-full">
              {items.length}
            </span>
          </div>
          <button
            onClick={closeCart}
            className="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 transition-colors rounded-full hover:bg-slate-100 dark:hover:bg-slate-700"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-24 h-24 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center mb-6">
                <ShoppingBag className="w-12 h-12 text-slate-400" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">السلة فارغة</h3>
              <button
                onClick={closeCart}
                className="inline-flex items-center gap-2 bg-orange-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-orange-600 transition-colors"
              >
                تصفح المنتجات
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map(item => (
                <div
                  key={item.product.id}
                  className="flex gap-4 p-4 bg-slate-50 dark:bg-slate-700 rounded-xl animate-fade-in"
                >
                  {/* عرض صورة المنتج باستخدام imageUrl */}
                  <img
                    src={item.product.imageUrl || 'https://via.placeholder.com/150'}
                    alt={item.product.name}
                    className="w-20 h-20 object-cover rounded-xl flex-shrink-0 border border-slate-200 dark:border-slate-600"
                    onError={(e) => { e.currentTarget.src = 'https://via.placeholder.com/150'; }}
                  />

                  {/* Product Info */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-slate-900 dark:text-white truncate">
                      {item.product.name}
                    </h4>
                    <p className="text-orange-500 font-bold mt-1">
                      {item.product.price.toFixed(2)} $
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-600">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="p-2 text-slate-600 dark:text-slate-300 hover:text-orange-500 transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="px-3 font-bold text-slate-900 dark:text-white min-w-[2rem] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="p-2 text-slate-600 dark:text-slate-300 hover:text-orange-500 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
            <div className="flex justify-between items-center mb-4">
              <span className="text-slate-600 dark:text-slate-300">المجموع الفرعي</span>
              <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
                {totalPrice.toFixed(2)} $
              </span>
            </div>

            <button 
              onClick={() => {
                navigate('/checkout');
                closeCart();
              }}
              className="w-full bg-orange-500 text-white py-4 rounded-xl font-bold text-lg hover:bg-orange-600 transition-colors flex items-center justify-center gap-2"
            >
              إتمام الطلب
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;