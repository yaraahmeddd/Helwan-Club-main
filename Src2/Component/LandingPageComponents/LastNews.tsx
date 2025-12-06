import React, { useState, useEffect, useRef } from 'react';
import type { NewsItem, Category } from './new';

const LastNews: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);
  const [email, setEmail] = useState<string>('');
  const newsCardsRef = useRef<(HTMLDivElement | null)[]>([]);

  const categories: Category[] = [
    { id: 'all', name: 'all', label: 'الكل' },
    { id: 'achievements', name: 'achievements', label: 'الإنجازات' },
    { id: 'events', name: 'events', label: 'الفعاليات' },
    { id: 'announcements', name: 'announcements', label: 'الإعلانات' },
    { id: 'academy', name: 'academy', label: 'الأكاديمية' },
  ];

  const featuredNews: NewsItem[] = [
    {
      id: 1,
      title: 'فريق نادي حلوان يحقق بطولة الدوري المحلي',
      excerpt: 'حقق فريق نادي حلوان لكرة القدم إنجازاً كبيراً بفوزه ببطولة الدوري المحلي للمرة الخامسة على التوالي في مباراة مثيرة...',
      content: '',
      image: '/api/placeholder/800/600',
      category: 'achievements',
      date: '04-12-2024',
      timeAgo: 'منذ 3 ساعات',
      isFeatured: true
    },
    {
      id: 2,
      title: 'بطولة داخلية للسباحة الأسبوع القادم',
      excerpt: '',
      content: '',
      image: '/api/placeholder/300/300',
      category: 'events',
      date: '04-12-2024',
      timeAgo: 'منذ 5 ساعات'
    },
    {
      id: 3,
      title: 'افتتاح أكاديمية جديدة للجمباز',
      excerpt: '',
      content: '',
      image: '/api/placeholder/300/300',
      category: 'academy',
      date: '04-12-2024',
      timeAgo: 'منذ 8 ساعات'
    }
  ];

  const allNews: NewsItem[] = [
    {
      id: 4,
      title: 'محمد أحمد يحقق الميدالية الذهبية في بطولة الجمهورية',
      excerpt: 'حقق اللاعب محمد أحمد من نادي حلوان إنجازاً رائعاً بفوزه بالميدالية الذهبية...',
      content: '',
      image: '/api/placeholder/400/300',
      category: 'achievements',
      date: '04-12-2024',
      timeAgo: '04-12-2024'
    },
    {
      id: 5,
      title: 'يوم رياضي مفتوح للعائلات نهاية الأسبوع',
      excerpt: 'ينظم نادي حلوان يوماً رياضياً مفتوحاً لجميع الأعضاء وعائلاتهم مع فعاليات...',
      content: '',
      image: '/api/placeholder/400/300',
      category: 'events',
      date: '03-12-2024',
      timeAgo: '03-12-2024'
    },
    {
      id: 6,
      title: 'عرض خاص على الاشتراكات السنوية حتى نهاية الشهر',
      excerpt: 'احصل على خصم 20% على جميع الاشتراكات السنوية الجديدة لفترة محدودة...',
      content: '',
      image: '/api/placeholder/400/300',
      category: 'announcements',
      date: '02-12-2024',
      timeAgo: '02-12-2024'
    },
    {
      id: 7,
      title: 'بدء التسجيل في أكاديمية كرة السلة للناشئين',
      excerpt: 'فتح باب التسجيل في أكاديمية كرة السلة للأعمار من 8 إلى 14 سنة مع مدربين...',
      content: '',
      image: '/api/placeholder/400/300',
      category: 'academy',
      date: '01-12-2024',
      timeAgo: '01-12-2024'
    },
    {
      id: 8,
      title: 'فريق السباحة يحطم الرقم القياسي المحلي',
      excerpt: 'حقق فريق السباحة إنجازاً تاريخياً بتحطيم الرقم القياسي المحلي في سباق التتابع...',
      content: '',
      image: '/api/placeholder/400/300',
      category: 'achievements',
      date: '30-11-2024',
      timeAgo: '30-11-2024'
    },
    {
      id: 9,
      title: 'بطولة تنس الطاولة الشهرية القادمة',
      excerpt: 'استعد للمشاركة في بطولة تنس الطاولة الشهرية مع جوائز قيمة للفائزين...',
      content: '',
      image: '/api/placeholder/400/300',
      category: 'events',
      date: '28-11-2024',
      timeAgo: '28-11-2024'
    }
  ];

  useEffect(() => {
    setNewsItems(allNews);
    
    // // Add Cairo font to document head
    // const link = document.createElement('link');
    // link.href = 'https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap';
    // link.rel = 'stylesheet';
    // document.head.appendChild(link);

    // // Set document direction
    // document.documentElement.dir = 'rtl';
    // document.documentElement.lang = 'ar';

    // Animation on load
    const timer = setTimeout(() => {
      newsCardsRef.current.forEach((card, index) => {
        if (card) {
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, index * 100);
        }
      });
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const handleFilterClick = (filterId: string) => {
    setActiveFilter(filterId);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`شكراً لاشتراكك! سنرسل لك آخر الأخبار على: ${email}`);
    setEmail('');
  };

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case 'achievements':
        return { label: 'إنجاز', class: 'bg-[#FDBF00]/90 text-[#0A1A44]' };
      case 'events':
        return { label: 'فعالية', class: 'bg-blue-500/90 text-white' };
      case 'announcements':
        return { label: 'إعلان', class: 'bg-red-500/90 text-white' };
      case 'academy':
        return { label: 'أكاديمية', class: 'bg-green-500/90 text-white' };
      default:
        return { label: 'أخبار', class: 'bg-gray-500/90 text-white' };
    }
  };

  const filteredNews = newsItems.filter(item => {
    const matchesFilter = activeFilter === 'all' || item.category === activeFilter;
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'events':
        return 'bg-blue-100 text-[#0A1A44]';
      case 'academy':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="font-cairo bg-gray-50" dir="rtl">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0e1c38] hero-pattern">
        <div className="gradient-overlay">
          <div className="container mx-auto px-4 py-20 md:py-32">
            <div className="max-w-4xl mx-auto text-center text-white animate-fade-in">
              <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
                آخر الأخبار
              </h1>
              <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
                تابع أحدث أخبار نادي حلوان والإنجازات والفعاليات
              </p>
            </div>
          </div>
        </div>
        
        {/* Decorative Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#F9FAFB"/>
          </svg>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-gray-700 font-bold">تصفية حسب:</span>
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => handleFilterClick(category.id)}
                  className={`filter-btn px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 ${
                    activeFilter === category.id
                      ? 'bg-gradient-to-r from-[#0A1A44] to-[#0e1c38] text-white'
                      : 'bg-gray-100 hover:bg-gray-200'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
            
            <div className="flex items-center gap-2 bg-gray-100 rounded-full px-4 py-2">
              <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
              <input
                type="text"
                placeholder="ابحث في الأخبار..."
                value={searchTerm}
                onChange={handleSearchChange}
                className="bg-transparent border-none outline-none text-gray-700 w-48"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured News */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">الأخبار المميزة</h2>
            <div className="h-1 w-20 bg-[#FDBF00] rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Main Featured News */}
            <div 
              className="news-card bg-white rounded-3xl shadow-xl overflow-hidden cursor-pointer opacity-0 transform translate-y-4 transition-all duration-300"
              data-category="achievements"
              ref={el => newsCardsRef.current[0] = el}
            >
              <div className="relative h-80 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
                <img 
                  src={featuredNews[0].image} 
                  alt={featuredNews[0].title}
                  className="news-image w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 z-20">
                  <span className="category-badge bg-[#FDBF00]/90 text-[#0A1A44] px-4 py-2 rounded-full text-sm font-bold">
                    إنجاز رياضي
                  </span>
                </div>
                <div className="absolute bottom-6 right-6 left-6 z-20 text-white">
                  <h3 className="text-2xl md:text-3xl font-bold mb-2 leading-tight">
                    {featuredNews[0].title}
                  </h3>
                  <p className="text-white/90 text-sm mb-3">{featuredNews[0].timeAgo}</p>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 leading-relaxed">
                  {featuredNews[0].excerpt}
                </p>
                <button className="mt-4 text-[#0A1A44] font-bold hover:text-[#FDBF00] transition-colors flex items-center gap-2">
                  <span>اقرأ المزيد</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/>
                  </svg>
                </button>
              </div>
            </div>

            {/* Secondary Featured News */}
            <div className="grid grid-cols-1 gap-6">
              {featuredNews.slice(1).map((news, index) => (
                <div
                  key={news.id}
                  className="news-card bg-white rounded-3xl shadow-lg overflow-hidden cursor-pointer flex opacity-0 transform translate-y-4 transition-all duration-300"
                  data-category={news.category}
                  ref={el => newsCardsRef.current[index + 1] = el}
                >
                  <div className="relative w-40 flex-shrink-0 overflow-hidden">
                    <img 
                      src={news.image} 
                      alt={news.title}
                      className="news-image w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex-1">
                    <span className={`inline-block ${getCategoryColor(news.category)} px-3 py-1 rounded-full text-xs font-bold mb-2`}>
                      {getCategoryBadge(news.category).label}
                    </span>
                    <h3 className="text-xl font-bold text-gray-900 mb-2 leading-tight">
                      {news.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-2">{news.timeAgo}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Latest News Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">جميع الأخبار</h2>
            <div className="h-1 w-20 bg-[#FDBF00] rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredNews.map((news, index) => {
              const badge = getCategoryBadge(news.category);
              return (
                <div
                  key={news.id}
                  className="news-card bg-white rounded-3xl shadow-lg overflow-hidden cursor-pointer opacity-0 transform translate-y-4 transition-all duration-300"
                  data-category={news.category}
                  ref={el => newsCardsRef.current[index + 3] = el}
                >
                  <div className="relative h-56 overflow-hidden">
                    <img 
                      src={news.image} 
                      alt={news.title}
                      className="news-image w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4">
                      <span className={`category-badge ${badge.class} px-3 py-1.5 rounded-full text-xs font-bold`}>
                        {badge.label}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                      </svg>
                      <span>{news.date}</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight">
                      {news.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {news.excerpt}
                    </p>
                    <button className="text-[#0A1A44] font-bold hover:text-[#FDBF00] transition-colors text-sm flex items-center gap-2">
                      <span>اقرأ المزيد</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/>
                      </svg>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Load More Button */}
          <div className="text-center mt-12">
            <button className="bg-gradient-to-r from-[#0e1c38] to-[#0A1A44] hover:from-[#0A1A44] hover:to-[#0e1c38] text-white px-10 py-4 rounded-full font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105">
              عرض المزيد من الأخبار
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gradient-to-r from-[#0e1c38] to-[#0A1A44]">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center text-white">
            <div className="mb-8">
              <svg className="w-20 h-20 mx-auto mb-6 text-[#FDBF00]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
              </svg>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">اشترك في النشرة الإخبارية</h2>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              احصل على آخر الأخبار والإنجازات مباشرة في بريدك الإلكتروني
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
              <input 
                type="email" 
                placeholder="أدخل بريدك الإلكتروني"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-6 py-4 rounded-full text-gray-900 text-lg outline-none focus:ring-4 focus:ring-[#FDBF00]/30"
                required
              />
              <button 
                type="submit"
                className="bg-[#FDBF00] hover:bg-[#ffd700] text-[#0e1c38] px-10 py-4 rounded-full font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
              >
                اشترك الآن
              </button>
            </form>
          </div>
        </div>
      </section>

      <style>{`
        .gradient-overlay {
          background: linear-gradient(135deg, rgba(10, 26, 68, 0.95) 0%, rgba(14, 28, 56, 0.9) 100%);
        }
        
        .hero-pattern {
          background-image: 
            radial-gradient(circle at 20% 50%, rgba(253, 191, 0, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(253, 191, 0, 0.1) 0%, transparent 50%);
        }
        
        .news-card {
          transition: all 0.3s ease;
        }
        
        .news-card:hover {
          transform: translateY(-8px);
        }
        
        .news-card:hover .news-image {
          transform: scale(1.1);
        }
        
        .news-image {
          transition: transform 0.5s ease;
        }
        
        .category-badge {
          backdrop-filter: blur(10px);
        }
        
        .animate-fade-in {
          animation: fadeIn 0.6s ease-in;
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default LastNews;