import React, { useState, useMemo, useEffect } from 'react';
import { Search, Filter, Grid, List, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom'; // تم استيراد هذا للتحكم في الرابط
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';

const ProductsPage: React.FC = () => {
  const [searchParams] = useSearchParams(); // استخدام بارامترات الرابط
  const [searchQuery, setSearchQuery] = useState('');
  
  // ضبط الفئة الافتراضية بناءً على الرابط، وإلا "all"
  const [selectedCategory, setSelectedCategory] = useState<string>(searchParams.get('category') || 'all');
  
  const [sortBy, setSortBy] = useState<string>('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);

  // تحديث الفئة إذا تغير الرابط أثناء وجود المستخدم في الصفحة
  useEffect(() => {
    const categoryFromUrl = searchParams.get('category');
    if (categoryFromUrl) {
      setSelectedCategory(categoryFromUrl);
    } else {
      setSelectedCategory('all');
    }
  }, [searchParams]);

  // دالة الصعود للأعلى
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by search
    if (searchQuery) {
      result = result.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      result = result.filter(product => product.category === selectedCategory);
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        result = result.filter(p => p.isNew).concat(result.filter(p => !p.isNew));
        break;
      default:
        // Featured (sale items first)
        result = result.filter(p => p.isSale).concat(result.filter(p => !p.isSale));
    }

    return result;
  }, [searchQuery, selectedCategory, sortBy]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-orange-500 to-pink-500 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            جميع المنتجات
          </h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto">
            اكتشف مجموعتنا الكاملة من معدات الجري والإكسسوارات الرياضية
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Controls */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="البحث عن منتجات..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pr-12 pl-4 py-3 bg-white dark:bg-slate-800 rounded-xl text-slate-900 dark:text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Controls */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowFilters(true)}
              className="lg:hidden flex items-center gap-2 px-4 py-3 bg-white dark:bg-slate-800 rounded-xl text-slate-700 dark:text-white"
            >
              <Filter className="w-5 h-5" />
              <span>تصفية</span>
            </button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 bg-white dark:bg-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="featured">المميزة</option>
              <option value="newest">الأحدث</option>
              <option value="price-low">السعر: من الأقل</option>
              <option value="price-high">السعر: من الأعلى</option>
              <option value="rating">الأعلى تقييماً</option>
            </select>

            <div className="hidden sm:flex items-center gap-1 bg-white dark:bg-slate-800 rounded-xl p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-orange-500 text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'list'
                    ? 'bg-orange-500 text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar Filters - Desktop */}
          <div className="hidden lg:block w-64 flex-shrink-0">
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 sticky top-24">
              <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-4">
                التصنيفات
              </h3>
              <div className="space-y-2">
                <button
                  onClick={() => { setSelectedCategory('all'); scrollToTop(); }}
                  className={`w-full text-right px-4 py-3 rounded-xl transition-colors ${
                    selectedCategory === 'all'
                      ? 'bg-orange-500 text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  الكل
                </button>
                {categories.map(category => (
                  <button
                    key={category.id}
                    onClick={() => { setSelectedCategory(category.id); scrollToTop(); }}
                    className={`w-full text-right px-4 py-3 rounded-xl transition-colors capitalize ${
                      selectedCategory === category.id
                        ? 'bg-orange-500 text-white'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile Filters Modal */}
          {showFilters && (
            <>
              <div
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 lg:hidden"
                onClick={() => setShowFilters(false)}
              />
              <div className="fixed top-0 right-0 h-full w-80 bg-white dark:bg-slate-800 z-50 lg:hidden animate-slide-in-right p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                    التصنيفات
                  </h3>
                  <button
                    onClick={() => setShowFilters(false)}
                    className="p-2 text-slate-500"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
                <div className="space-y-2">
                  <button
                    onClick={() => { setSelectedCategory('all'); setShowFilters(false); scrollToTop(); }}
                    className={`w-full text-right px-4 py-3 rounded-xl transition-colors ${
                      selectedCategory === 'all'
                        ? 'bg-orange-500 text-white'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    الكل
                  </button>
                  {categories.map(category => (
                    <button
                      key={category.id}
                      onClick={() => { setSelectedCategory(category.id); setShowFilters(false); scrollToTop(); }}
                      className={`w-full text-right px-4 py-3 rounded-xl transition-colors capitalize ${
                        selectedCategory === category.id
                          ? 'bg-orange-500 text-white'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Products Grid */}
          <div className="flex-1">
            <div className="mb-4 text-slate-600 dark:text-slate-400">
              عرض {filteredProducts.length} منتج
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                  لم يتم العثور على منتجات
                </h3>
                <p className="text-slate-500 dark:text-slate-400">
                  جرب البحث بكلمات مختلفة أو تغيير التصنيف
                </p>
              </div>
            ) : (
              <div className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                  : 'space-y-4'
              }>
                {filteredProducts.map((product, index) => (
                  <div
                    key={product.id}
                    className="animate-fade-in-up"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;