// src/data/products.ts

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  salePrice?: number; // تمت إضافته ليعمل مع منطق العروض
  category: string;
  rating: number; // تم التأكد من كونه رقماً فقط لتجنب أخطاء العرض في React
  isNew?: boolean;
  isSale?: boolean;
  description: string;
  imageUrl: string;
  image?: string; 
  sizes?: string[];
  colors?: string[];
}

export const products: Product[] = [
  // ==================== 1. SHOES (10 Products) ====================
  {
    id: 1,
    name: "Nike Air Max Alpha",
    price: 129.99,
    originalPrice: 159.99,
    salePrice: 129.99,
    category: "shoes",
    rating: 4.8,
    isSale: true,
    description: "حذاء رياضي متطور يوفر أقصى درجات الراحة والثبات أثناء التمارين الشاقة والجري لمسافات طويلة.",
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80",
    sizes: ["40", "41", "42", "43", "44"]
  },
  {
    id: 2,
    name: "Adidas Ultraboost Light",
    price: 189.99,
    category: "shoes",
    rating: 4.9,
    isNew: true,
    description: "خفة وزن لا مثيل لها مع تقنية كبسولات الطاقة التي تمنحك دفعاً إضافياً مع كل خطوة.",
    imageUrl: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500&q=80"
  },
  {
    id: 3,
    name: "Puma Softride Rift",
    price: 89.99,
    originalPrice: 110.00,
    salePrice: 89.99,
    category: "shoes",
    rating: 4.5,
    isSale: true,
    description: "حذاء يومي مريح جداً ببطانة ناعمة وتصميم عصري يناسب الجري والكاجوال.",
    imageUrl: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80"
  },
  {
    id: 4,
    name: "Under Armour Phantom 3",
    price: 140.00,
    category: "shoes",
    rating: 4.6,
    description: "يتميز بجزء علوي مرن وجوارب مدمجة لحماية الكاحل وتوفير مرونة كاملة للقدم.",
    imageUrl: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=500&q=80"
  },
  {
    id: 5,
    name: "New Balance Fresh Foam",
    price: 135.00,
    category: "shoes",
    rating: 4.7,
    description: "تصميم هندسي دقيق يوفر هبوطاً ناعماً على الأسطح الصلبة، مثالي للجري في الطرقات.",
    imageUrl: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=500&q=80"
  },
  {
    id: 6,
    name: "Reebok Nano X3 Sport",
    price: 119.99,
    category: "shoes",
    rating: 4.4,
    description: "حذاء تدريب شامل وجري سريع، يتميز بنعل سفلي مطاطي متين مانع للانزلاق.",
    imageUrl: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500&q=80"
  },
  {
    id: 7,
    name: "Asics Gel-Kayano 30",
    price: 159.99,
    category: "shoes",
    rating: 4.9,
    isNew: true,
    description: "ملك الثبات المسافات الطويلة، يقدم دعماً مثالياً للقدم التي تميل للداخل أثناء الجري.",
    imageUrl: "https://images.unsplash.com/photo-1514989940723-e8e5163ccbe8?w=500&q=80"
  },
  {
    id: 8,
    name: "Salomon Speedcross 6",
    price: 145.00,
    category: "shoes",
    rating: 4.8,
    description: "مخصص للمغامرات والجري في الجبال والطرق الوعرة والموحلة بفضل نتوءات النعل القوية.",
    imageUrl: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=500&q=80"
  },
  {
    id: 9,
    name: "Mizuno Wave Rider 27",
    price: 130.00,
    category: "shoes",
    rating: 4.6,
    description: "مزيج ممتاز بين امتصاص الصدمات والاستجابة السريعة، حذاء يعمر طويلاً.",
    imageUrl: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=500&q=80"
  },
  {
    id: 10,
    name: "Nike Air Max Invigor",
    price: 109.99,
    category: "shoes",
    rating: 4.5,
    description: "تجمع بين الخفة والأناقة الرياضية، مناسبة للمشي الطويل والركض الخفيف.",
    imageUrl: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=500&q=80"
  },

  // ==================== 2. APPAREL ====================
  {
    id: 11,
    name: "Nike Dry-Fit Sports T-Shirt",
    price: 29.99,
    originalPrice: 39.99,
    salePrice: 29.99,
    category: "apparel",
    rating: 4.7,
    isSale: true,
    description: "تيشيرت رياضي خفيف ممتاز يطرد العرق ويحافظ على برودة الجسم.",
    imageUrl: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=500&q=80"
  },
  {
    id: 12,
    name: "Adidas Training Hoodie",
    price: 59.99,
    category: "apparel",
    rating: 4.8,
    isNew: true,
    description: "هودي دافئ ومريح، مثالي للإحماء أو الركض في الطقس البارد.",
    imageUrl: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&q=80"
  },
  {
    id: 13,
    name: "Under Armour Gym Shorts",
    price: 34.99,
    category: "apparel",
    rating: 4.5,
    description: "شورت مريح فضفاض يسمح بحرية حركة كاملة لتمارين القدمين والجري.",
    imageUrl: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=500&q=80"
  },
  {
    id: 14,
    name: "Puma Tech Fleece Jacket",
    price: 79.99,
    category: "apparel",
    rating: 4.6,
    description: "جاكيت رياضي خفيف الوزن ومقاوم للرياح بتصميم عصري وأنيق.",
    imageUrl: "https://images.unsplash.com/photo-1544923246-77307dd654cb?w=500&q=80"
  },
  {
    id: 15,
    name: "Premium Gym Tank Top",
    price: 19.99,
    category: "apparel",
    rating: 4.3,
    description: "تيشيرت كت قطني ناعم مخصص للتمارين عالية الكثافة.",
    imageUrl: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=500&q=80"
  },
  {
    id: 16,
    name: "Reebok Training Leggings",
    price: 44.99,
    category: "apparel",
    rating: 4.6,
    description: "بنطال ضاغط يدعم العضلات ويساعد على تحسين الأداء الرياضي.",
    imageUrl: "https://images.unsplash.com/photo-1506152983158-b4a74a01c721?w=500&q=80"
  },
  {
    id: 17,
    name: "Sports Bra High Support",
    price: 28.00,
    category: "apparel",
    rating: 4.5,
    description: "توفر ثبات ودعم كامل أثناء الجري والتمارين الهوائية العنيفة.",
    imageUrl: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=500&q=80"
  },
  {
    id: 18,
    name: "Athletic Compression Socks",
    price: 12.99,
    category: "apparel",
    rating: 4.7,
    description: "جوارب طويلة مخصصة لتحسين الدورة الدموية في الساقين أثناء الجري الطويل.",
    imageUrl: "https://images.unsplash.com/photo-1582966772680-860e372bb558?w=500&q=80"
  },
  {
    id: 19,
    name: "Full Gym Tracksuit Set",
    price: 94.99,
    category: "apparel",
    rating: 4.8,
    description: "طقم بدلة رياضية كامل من خامات فاخرة ومقاومة للوبر والتعرق.",
    imageUrl: "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=500&q=80"
  },
  {
    id: 20,
    name: "Summer Jogger Pants",
    price: 39.99,
    category: "apparel",
    rating: 4.4,
    description: "بنطال جوجر خفيف ومريح جداً للاستخدام اليومي والتمارين الخفيفة.",
    imageUrl: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=500&q=80"
  },

  // ==================== 3. ACCESSORIES ====================
  {
    id: 21,
    name: "Tactical Gym Backpack",
    price: 54.99,
    originalPrice: 69.99,
    salePrice: 54.99,
    category: "accessories",
    rating: 4.8,
    isSale: true,
    description: "حقيبة ظهر رياضية متينة تتسع لجميع ملابسك، وجبائر اليد، وزجاجات المياه والأغراض الشخصية.",
    imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80"
  },
  {
    id: 22,
    name: "Sports Polarized Sunglasses",
    price: 24.99,
    category: "accessories",
    rating: 4.5,
    isNew: true,
    description: "نظارة مستقطبة خفيفة الوزن ومريحة جداً، تحمي العين من الشمس الساطعة أثناء الركض والركوب.",
    imageUrl: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80"
  },
  {
    id: 23,
    name: "Stainless Steel Shaker Bottle",
    price: 19.99,
    category: "accessories",
    rating: 4.7,
    description: "زجاجة خفق البروتين والماء عازلة للحرارة ومصنوعة من الفولاذ المقاوم للصدأ بالكامل.",
    imageUrl: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&q=80"
  },
  {
    id: 24,
    name: "Leather Weightlifting Gloves",
    price: 15.99,
    originalPrice: 20.79,
    salePrice: 15.99,
    category: "accessories",
    rating: 4.4,
    isSale: true,
    description: "قفازات جلدية أصلية مبطنة من الداخل لمنع مسامير اليد والانزلاق أثناء التمرين.",
    imageUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=500&q=80"
  },
  {
    id: 25,
    name: "Professional Jump Rope",
    price: 11.99,
    category: "accessories",
    rating: 4.6,
    description: "حبل قفز سريع مزود بمحامل كرات معدنية لزيادة سرعة الدوران وحرق السعرات الحرارية.",
    imageUrl: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=500&q=80"
  },
  {
    id: 26,
    name: "Resistance Bands Set",
    price: 22.50,
    category: "accessories",
    rating: 4.7,
    description: "مجموعة من 5 حبال مقاومة بمستويات قوة مختلفة لتمارين الجسم الكامل في المنزل.",
    imageUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=500&q=80"
  },
  {
    id: 27,
    name: "Running Phone Armband",
    price: 14.99,
    originalPrice: 19.49,
    salePrice: 14.99,
    category: "accessories",
    rating: 4.3,
    isSale: true,
    description: "حزام ذراع مرن ومقاوم للعرق يتسع للهواتف الذكية الكبيرة وشاشته تدعم اللمس.",
    imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&q=80"
  },
  {
    id: 28,
    name: "Microfiber Travel Towel",
    price: 13.99,
    category: "accessories",
    rating: 4.5,
    description: "منشفة سريعة الامتصاص والتجفيف، حجمها صغير ومثالية لحقيبة الجيم.",
    imageUrl: "https://images.unsplash.com/photo-1620331311520-246422fd82f9?w=500&q=80"
  },
  {
    id: 29,
    name: "Slim Sports Waist Pack",
    price: 16.99,
    category: "accessories",
    rating: 4.2,
    description: "حزام خصر رفيع ومريح جداً لحفظ الكروت والبطاقات والمفاتيح دون الشعور بوزنها.",
    imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80"
  },
  {
    id: 30,
    name: "Sports Cap Mesh Vent",
    price: 18.00,
    originalPrice: 24.00,
    salePrice: 18.00,
    category: "accessories",
    rating: 4.6,
    isSale: true,
    description: "كاب رياضي خفيف مزود بفتحات تهوية جانبية لحماية الرأس من الشمس وتبريدها.",
    imageUrl: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500&q=80"
  },

  // ==================== 4. ELECTRONICS ====================
  {
    id: 31,
    name: "Garmin Forerunner 965 GPS",
    price: 499.99,
    originalPrice: 549.99,
    salePrice: 499.99,
    category: "electronics",
    rating: 4.9,
    isSale: true,
    description: "ساعة الجري المحترفة بشاشة ممتازة وخرائط ملونة مدمجة مع قياس متطور لنبضات القلب والمسافة.",
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80"
  },
  {
    id: 32,
    name: "Apple Watch Ultra Sport",
    price: 799.00,
    category: "electronics",
    rating: 4.9,
    isNew: true,
    description: "الساعة الأقوى بهيكل من التيتانيوم وعمر بطارية طويل، مصممة لرياضات التحمل والمغامرات القاسية.",
    imageUrl: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=500&q=80"
  },
  {
    id: 33,
    name: "Shokz OpenRun Pro Earbuds",
    price: 159.99,
    category: "electronics",
    rating: 4.7,
    description: "سماعات رياضية تعمل بتقنية التوصيل العظمي، تسمح لك بسماع الموسيقى مع مراعاة أصوات الشارع المحيطة.",
    imageUrl: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&q=80"
  },
  {
    id: 34,
    name: "Fitbit Charge 6 Tracker",
    price: 149.95,
    category: "electronics",
    rating: 4.5,
    description: "سوار ذكي متطور لمراقبة الأنشطة اليومية، جودة النوم، مستويات التوتر، ومعدل ضربات القلب بدقة.",
    imageUrl: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&q=80"
  },
  {
    id: 35,
    name: "JBL Reflect Flow Pro",
    price: 129.99,
    category: "electronics",
    rating: 4.6,
    description: "سماعات بلوتوث رياضية عازلة للضوضاء ومقاومة بالكامل للمياه والأتربة بمعيار قوي جداً.",
    imageUrl: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&q=80"
  },
  {
    id: 36,
    name: "Samsung Galaxy Watch 6",
    price: 279.99,
    category: "electronics",
    rating: 4.6,
    description: "تحليل ذكي لتركيبة الجسم وتتبع دقيق لمعدلات اللياقة البدنية عبر شاشة مذهلة وعالية الوضوح.",
    imageUrl: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=500&q=80"
  },
  {
    id: 37,
    name: "Polar H10 Heart Rate Sensor",
    price: 89.90,
    category: "electronics",
    rating: 4.8,
    description: "حزام الصدر الأكثر دقة في العالم لقياس نبضات القلب وربطه بجميع الساعات وتطبيقات الهواتف.",
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80"
  },
  {
    id: 38,
    name: "Suunto Race Sport Watch",
    price: 449.00,
    category: "electronics",
    rating: 4.7,
    description: "ساعة رياضية فاخرة بشاشة AMOLED مخصصة للسباقات والتدريبات وتتبع مؤشرات الاستشفاء العضلي.",
    imageUrl: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&q=80"
  },
  {
    id: 39,
    name: "Sony Float Run Headphones",
    price: 129.99,
    category: "electronics",
    rating: 4.4,
    description: "تصميم فريد خارج الأذن يمنع الضغط تماماً، ويوفر صوتاً نقياً وثباتاً رهيباً أثناء الركض والقفز.",
    imageUrl: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500&q=80"
  },
  {
    id: 40,
    name: "Anker Soundcore Sport X10",
    price: 69.99,
    originalPrice: 89.99,
    salePrice: 69.99,
    category: "electronics",
    rating: 4.5,
    isSale: true,
    description: "خطافات أذن قابلة للتدوير تضمن عدم سقوط السماعة نهائياً، مع صوت باس قوي وممتاز للتمارين الحماسية.",
    imageUrl: "https://images.unsplash.com/photo-1608156639585-b3a032ef9689?w=500&q=80"
  },

  // ==================== 5. NUTRITION ====================
  {
    id: 41,
    name: "Gold Standard Whey Protein",
    price: 74.99,
    originalPrice: 89.99,
    salePrice: 74.99,
    category: "nutrition",
    rating: 4.9,
    isSale: true,
    description: "علبة مكمل واي بروتين النقي والشهير لبناء الألياف العضلية الصافية وتسريع الاستشفاء.",
    imageUrl: "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?w=500&q=80"
  },
  {
    id: 42,
    name: "Creatine Monohydrate Powder",
    price: 29.99,
    category: "nutrition",
    rating: 4.8,
    isNew: true,
    description: "بودرة كرياتين صافي 100% لزيادة سعة التحمل، الحجم العضلي، والقوة التفجيرية أثناء التمرين.",
    imageUrl: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=500&q=80"
  },
  {
    id: 43,
    name: "C4 Pre-Workout Energy",
    price: 39.99,
    category: "nutrition",
    rating: 4.6,
    description: "مكمل الطاقة والتركيز الخارق قبل التمرين لتفجير مستويات الأداء والقوة البدنية.",
    imageUrl: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=500&q=80"
  },
  {
    id: 44,
    name: "BCAA Amino Energy Drink",
    price: 24.99,
    category: "nutrition",
    rating: 4.7,
    description: "مشروب الأحماض الأمينية المتشعبة لحماية العضلات من الهدم وترطيب الجسم بالكامل.",
    imageUrl: "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?w=500&q=80"
  },
  {
    id: 45,
    name: "Omega-3 Fish Oil Capsules",
    price: 19.99,
    category: "nutrition",
    rating: 4.5,
    description: "كبسولات أوميجا 3 النقية لدعم صحة المفاصل، القلب، وتخفيف الالتهابات العضلية العميقة.",
    imageUrl: "https://images.unsplash.com/photo-1611926653458-09294b3142bf?w=500&q=80"
  },
  {
    id: 46,
    name: "Daily Multi-Vitamin Bottles",
    price: 21.99,
    category: "nutrition",
    rating: 4.6,
    description: "مجموعة متكاملة من الفيتامينات والمعادن اليومية لتعزيز المناعة والنشاط البدني.",
    imageUrl: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=500&q=80"
  },
  {
    id: 47,
    name: "Organic Peanut Butter Smooth",
    price: 9.99,
    category: "nutrition",
    rating: 4.4,
    description: "زبدة فول سوداني طبيعية 100% بدون زيوت مهدرجة، مصدر ممتاز للدهون الصحية والبروتين.",
    imageUrl: "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?w=500&q=80"
  },
  {
    id: 48,
    name: "Mass Gainer Protein Tub",
    price: 64.99,
    category: "nutrition",
    rating: 4.7,
    description: "مكمل ضخامة عضلية غني بالكربوهيدرات النظيفة والسعرات الحرارية لزيادة الوزن والكتلة.",
    imageUrl: "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?w=500&q=80"
  },
  {
    id: 49,
    name: "Joint Support Glucosamine",
    price: 26.00,
    category: "nutrition",
    rating: 4.5,
    description: "تركيبة حماية الغضاريف والمفاصل من التآكل وتخفيف آلام الركبتين الناتجة عن الأوزان.",
    imageUrl: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=500&q=80"
  },
  {
    id: 50,
    name: "Isolate Whey Protein",
    price: 84.99,
    category: "nutrition",
    rating: 4.8,
    description: "واي بروتين معزول صفر دهون وصفر سكر، سريع الامتصاص ومثالي لفترات التنشيف الصارمة.",
    imageUrl: "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?w=500&q=80"
  }
];

export const categories = [
  { id: "shoes", name: "Shoes", icon: "Footprints" },
  { id: "apparel", name: "Apparel", icon: "Shirt" },
  { id: "accessories", name: "Accessories", icon: "Backpack" },
  { id: "electronics", name: "Electronics", icon: "Watch" },
  { id: "nutrition", name: "Nutrition", icon: "Apple" }
];

export const getProductsByCategory = (categoryId: string) => {
  return products.filter(product => product.category === categoryId);
};

export const getFeaturedProducts = () => {
  return products.filter(product => product.isSale || product.isNew);
};

export const getProductById = (id: number) => {
  return products.find(product => product.id === id);
};