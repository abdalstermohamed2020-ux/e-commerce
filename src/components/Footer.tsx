import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    shop: [
      { label: 'المنتجات', href: '/products' },
      { label: 'العروض', href: '/products?sale=true' },
      { label: 'التصنيفات', href: '/categories' },
      { label: 'الجديد', href: '/products?new=true' }
    ],
    support: [
      { label: 'تواصل معنا', href: '/contact' },
      { label: 'الأسئلة الشائعة', href: '/faq' },
      { label: 'سياسة الإرجاع', href: '/return-policy' },
      { label: 'تتبع الطلب', href: '/track-order' }
    ],
    company: [
      { label: 'من نحن', href: '/about' },
      { label: 'المدونة', href: '/blog' },
      { label: 'وظائف', href: '/careers' },
      { label: 'الشراكة', href: '/partners' }
    ]
  };

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'YouTube' }
  ];

  // تحديث بيانات طرق الدفع لتستخدم SVG شعارات حقيقية
  const paymentMethods = [
    { name: 'Visa', svg: <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M22.25 7.65c-.12-.45-.48-.65-.95-.65h-2.5c-.45 0-.75.25-.95.65L14.7 17h2.5l.5-1.5h3l.3 1.5h2.5L22.25 7.65zm-4.15 6.35l.9-3.2h.05l1.3 3.2h-2.25zM12.5 7h2.5l-1.5 10h-2.5L12.5 7zm-5 0l-2.5 6.5l-.3-1.5c-.35-1.15-1.5-2.4-2.85-3.05l1.6 7.5h2.5l3.85-10h-2.75z"/></svg> },
    { name: 'Mastercard', svg: <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><circle cx="8" cy="12" r="6"/><circle cx="16" cy="12" r="6"/><path d="M12 7.5A4.5 4.5 0 1012 16.5 4.5 4.5 0 1012 7.5z" opacity="0.8"/></svg> },
    { name: 'Apple Pay', svg: <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M18.71 14.24c-.16-2.09 1.6-3.1 1.68-3.14-.91-1.32-2.31-1.5-2.82-1.5-1.2-.12-2.34.72-2.95.72-.6 0-1.53-.72-2.52-.72-1.32.06-2.54.78-3.21 2.01-.1.18-1.58 4.15.34 6.81.54.78 1.18 1.66 2.02 1.63.78-.03 1.08-.51 2.03-.51.96 0 1.2.51 2.03.49.88-.02 1.4-.8 1.93-1.57.6-.88.85-1.74.87-1.78zm-3.32-8.3c.77-.92 1.28-2.2 1.14-3.47-1.1.04-2.43.73-3.21 1.65-.67.78-1.32 2.06-1.14 3.28 1.22.09 2.45-.58 3.21-1.46z"/></svg> },
    { name: 'PayPal', svg: <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M7.09 16.03c-.22 0-.44-.02-.66-.06l2.16-10.74c.06-.29.31-.51.61-.51h3.33c2.4 0 3.73.45 4.09 3.01.29 2.09-.34 3.79-1.63 4.96-1.34 1.23-3.26 1.34-5.3 1.34H7.09z"/></svg> }
  ];

  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-white transition-colors duration-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-extrabold text-lg">R</span>
              </div>
              <span className="text-xl font-bold">Running Shop</span>
            </Link>

            <p className="text-slate-400 mb-6 max-w-md">
              وجهتك الأولى لكل ما يتعلق برياضة الجري. نوفر أفضل المعدات والأزياء الرياضية بأفضل الأسعار مع خدمة توصيل سريعة.
            </p>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-slate-400">
                <MapPin className="w-5 h-5 text-orange-500" />
                <span>المنصوره، القاهرة، مصر</span>
              </div>
              <div className="flex items-center gap-3 text-slate-400">
                <Phone className="w-5 h-5 text-orange-500" />
                <span dir="ltr">+20 123 456 7890</span>
              </div>
              <div className="flex items-center gap-3 text-slate-400">
                <Mail className="w-5 h-5 text-orange-500" />
                <span>support@runningshop.com</span>
              </div>
            </div>

            <div className="flex gap-3">
              {socialLinks.map(social => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-slate-800 hover:bg-orange-500 rounded-xl flex items-center justify-center transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">المتجر</h3>
            <ul className="space-y-3">
              {footerLinks.shop.map(link => (
                <li key={link.href}>
                  <Link to={link.href} className="text-slate-400 hover:text-orange-500 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">الدعم</h3>
            <ul className="space-y-3">
              {footerLinks.support.map(link => (
                <li key={link.href}>
                  <Link to={link.href} className="text-slate-400 hover:text-orange-500 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">الشركة</h3>
            <ul className="space-y-3">
              {footerLinks.company.map(link => (
                <li key={link.href}>
                  <Link to={link.href} className="text-slate-400 hover:text-orange-500 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter - Responsive Update */}
        <div className="mt-12 pt-12 border-t border-slate-800">
          <div className="bg-gradient-to-r from-orange-500/10 to-pink-500/10 rounded-2xl p-6 md:p-8">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
              <div className="text-center lg:text-right">
                <h3 className="text-2xl font-bold mb-2">اشترك في نشرتنا البريدية</h3>
                <p className="text-slate-400">احصل على أحدث العروض والخصومات الحصرية</p>
              </div>
              <div className="flex flex-col sm:flex-row w-full lg:w-auto gap-3">
                <input
                  type="email"
                  placeholder="أدخل بريدك الإلكتروني"
                  className="w-full sm:w-80 px-6 py-3 bg-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <button className="px-8 py-3 bg-orange-500 hover:bg-orange-600 rounded-xl font-bold transition-colors whitespace-nowrap">
                  اشتراك
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-400 text-sm">
              © {currentYear} Running Shop. جميع الحقوق محفوظة.
            </p>

            <div className="flex items-center gap-4">
              {paymentMethods.map((method, index) => (
                <div
                  key={index}
                  className="w-12 h-8 bg-slate-800 rounded flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                  title={method.name}
                >
                  {method.svg}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;