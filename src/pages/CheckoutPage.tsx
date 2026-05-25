import { useState } from 'react';
import { useCart } from '../context/CartContext'; 
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, ShoppingBag, Tag } from 'lucide-react'; 
// استيراد المنتجات لإظهار الاقتراحات
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (clearCart) {
      clearCart();
    } 
    setIsSubmitted(true);
  };

  const applyCoupon = () => {
    if (coupon.toUpperCase() === 'SAVE10') {
      setDiscount(10);
    } else {
      alert('كود الخصم غير صالح!');
    }
  };

  const finalTotal = Math.max(0, totalPrice - discount);

  if (isSubmitted) {
    return (
      <div className="container mx-auto px-4 py-16 max-w-xl text-center" dir="rtl">
        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 animate-fade-in">
          <div className="w-20 h-20 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-12 h-12 text-green-500" />
          </div>
          
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-3">
            تم استلام طلبك بنجاح!
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
            شكرًا لتسوقك معنا. جاري مراجعة طلبك وتجهيزه، وسيتواصل معك فريق الشحن قريبًا لتأكيد التوصيل.
          </p>

          <div className="space-y-3">
            <button
              onClick={() => navigate('/')}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3.5 rounded-xl transition flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-5 h-5" />
              العودة للصفحة الرئيسية
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <h1 className="text-3xl font-bold mb-8 text-slate-900 dark:text-white text-right">إتمام الطلب</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8" dir="rtl">
        {/* اليمين: فورم بيانات الشحن */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
          <h2 className="text-xl font-semibold mb-6 text-slate-800 dark:text-slate-200">بيانات الشحن والتوصيل</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1 text-slate-600 dark:text-slate-400">الاسم بالكامل</label>
              <input type="text" required className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:border-orange-500" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-slate-600 dark:text-slate-400">رقم الجوال</label>
              <input type="tel" required className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:border-orange-500" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-slate-600 dark:text-slate-400">العنوان بالتفصيل</label>
              <input type="text" required className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:border-orange-500" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-slate-600 dark:text-slate-400">المدينة</label>
              <input type="text" required className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:border-orange-500" />
            </div>
            
            <button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-xl transition mt-6">
              تأكيد الطلب والدفع عند الاستلام
            </button>
          </form>
        </div>

        {/* اليسار: ملخص المنتجات */}
        <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 h-fit">
          <h2 className="text-xl font-semibold mb-6 text-slate-800 dark:text-slate-200">ملخص الطلب</h2>
          
          {/* خانة كود الخصم */}
          <div className="flex gap-2 mb-6">
            <div className="relative flex-1">
              <Tag className="absolute right-3 top-3.5 w-5 h-5 text-slate-400" />
              <input 
                type="text" 
                placeholder="كود الخصم" 
                className="w-full pl-3 pr-10 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
              />
            </div>
            <button onClick={applyCoupon} className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-4 rounded-xl font-bold">تطبيق</button>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-700 max-h-60 overflow-y-auto mb-4">
            {items.map((item) => (
              <div key={item.product.id} className="flex justify-between items-center py-3">
                <div className="flex items-center gap-3">
                  <img
                    src={item.product.imageUrl || 'https://via.placeholder.com/150'}
                    alt={item.product.name}
                    className="w-12 h-12 object-cover rounded-lg flex-shrink-0 border border-slate-200 dark:border-slate-600"
                    onError={(e) => { e.currentTarget.src = 'https://via.placeholder.com/150'; }}
                  />
                  <div>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white line-clamp-1">{item.product.name}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">الكمية: {item.quantity}</p>
                  </div>
                </div>
                <span className="font-bold text-sm text-slate-900 dark:text-white">{(item.product.price * item.quantity).toFixed(2)} $</span>
              </div>
            ))}
          </div>
          
          <div className="border-t border-slate-200 dark:border-slate-700 pt-4 space-y-2">
            <div className="flex justify-between text-slate-600 dark:text-slate-400">
              <span>الشحن</span>
              <span className="text-green-600 dark:text-green-400 font-bold">مجاني</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-green-600 dark:text-green-400 font-bold">
                <span>الخصم</span>
                <span>-{discount.toFixed(2)} $</span>
              </div>
            )}
            <div className="flex justify-between text-lg font-extrabold text-slate-900 dark:text-white pt-2">
              <span>المجموع الكلي</span>
              <span className="text-orange-500">{finalTotal.toFixed(2)} $</span>
            </div>
          </div>
        </div>
      </div>

      {/* قسم الاقتراحات */}
      <section className="mt-12 border-t pt-8">
        <h3 className="text-xl font-bold mb-6 text-slate-800 dark:text-white text-right">منتجات قد تهمك أيضاً</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products.slice(0, 4).map((product) => (
            <div key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};