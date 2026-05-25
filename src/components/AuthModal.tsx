import React, { useState } from 'react';
import { X, Mail, Lock, User, Phone, MapPin, ArrowRight } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const [isSignUp, setIsSignUp] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(isSignUp ? 'تم إنشاء الحساب بنجاح وتأكيد بياناتك!' : 'تم تسجيل الدخول بنجاح!');
    onClose();
  };

  return (
    <>
      {/* الخلفية المضببة */}
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] animate-fade-in"
        onClick={onClose}
      />

      {/* كارت التسجيل المرتكز في المنتصف */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-2xl z-[101] border border-slate-100 dark:border-slate-800 max-h-[90vh] overflow-y-auto animate-scale-in" dir="rtl">
        
        {/* زر الإغلاق */}
        <button 
          onClick={onClose}
          className="absolute top-4 left-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* العنوان */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {isSignUp ? 'إنشاء حساب جديد' : 'تسجيل الدخول'}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
            {isSignUp ? 'انضم إلى Running Shop وابدأ رحلتك الآن' : 'مرحباً بعودتك! سجل دخولك لمتابعة طلباتك'}
          </p>
        </div>

        {/* الفورم */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* الحقول الإضافية تظهر فقط في حالة إنشاء حساب جديد */}
          {isSignUp && (
            <>
              <div>
                <label className="block text-sm font-medium mb-1.5 text-slate-600 dark:text-slate-400">الاسم بالكامل</label>
                <div className="relative">
                  <input type="text" required className="w-full p-3 pr-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-sm text-slate-900 dark:text-white focus:outline-none focus:border-orange-500" placeholder="أدخل اسمك الثلاثي" />
                  <User className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5 text-slate-600 dark:text-slate-400">رقم الجوال</label>
                <div className="relative">
                  <input type="tel" required className="w-full p-3 pr-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-sm text-slate-900 dark:text-white focus:outline-none focus:border-orange-500 text-left font-mono" placeholder="01xxxxxxxxx" />
                  <Phone className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5 text-slate-600 dark:text-slate-400">المدينة</label>
                <div className="relative">
                  <input type="text" required className="w-full p-3 pr-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-sm text-slate-900 dark:text-white focus:outline-none focus:border-orange-500" placeholder="مثال: القاهرة، الإسكندرية" />
                  <MapPin className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>
            </>
          )}

          {/* الحقول الأساسية المشتركة */}
          <div>
            <label className="block text-sm font-medium mb-1.5 text-slate-600 dark:text-slate-400">البريد الإلكتروني</label>
            <div className="relative">
              <input type="email" required className="w-full p-3 pr-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-sm text-slate-900 dark:text-white focus:outline-none focus:border-orange-500 text-left font-mono" placeholder="name@example.com" />
              <Mail className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5 text-slate-600 dark:text-slate-400">كلمة المرور</label>
            <div className="relative">
              <input type="password" required className="w-full p-3 pr-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-sm text-slate-900 dark:text-white focus:outline-none focus:border-orange-500 text-left font-mono" placeholder="••••••••" />
              <Lock className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {!isSignUp && (
            <div className="text-left">
              <button type="button" className="text-xs text-orange-500 hover:underline">نسيت كلمة المرور؟</button>
            </div>
          )}

          <button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3.5 rounded-xl transition mt-4 flex items-center justify-center gap-2">
            {isSignUp ? 'إنشاء الحساب' : 'دخول'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* التبديل بين الحالتين */}
        <div className="text-center mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 text-sm">
          <span className="text-slate-500 dark:text-slate-400">
            {isSignUp ? 'لديك حساب بالفعل؟' : 'ليس لديك حساب حتى الآن؟'}
          </span>
          <button 
            type="button"
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-orange-500 font-bold mr-1.5 hover:underline"
          >
            {isSignUp ? 'تسجيل الدخول' : 'سجل حساباً جديداً'}
          </button>
        </div>

      </div>
    </>
  );
};

export default AuthModal;