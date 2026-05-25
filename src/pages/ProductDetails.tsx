import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { ArrowLeft, ShoppingCart, Star } from 'lucide-react';

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem } = useCart();
  
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return <div className="text-center py-20">المنتج غير موجود</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 mb-8 text-slate-500 hover:text-orange-500">
        <ArrowLeft className="w-5 h-5" /> العودة للخلف
      </button>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <img src={product.imageUrl || product.image} alt={product.name} className="w-full h-auto object-contain" />
        </div>

        <div>
          <h1 className="text-4xl font-bold text-slate-900 mb-4">{product.name}</h1>
          <p className="text-2xl font-bold text-orange-600 mb-6">{product.price.toFixed(2)} $</p>
          <p className="text-slate-600 mb-8 leading-relaxed">{product.description || "هذا المنتج لا يحتوي على وصف حالياً."}</p>
          
          <button 
            onClick={() => addItem(product)}
            className="w-full flex items-center justify-center gap-3 bg-orange-500 text-white py-4 rounded-2xl font-bold hover:bg-orange-600 transition-colors"
          >
            <ShoppingCart className="w-5 h-5" /> إضافة إلى السلة
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;