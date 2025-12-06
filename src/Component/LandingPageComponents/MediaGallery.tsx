import React, { useState, useEffect } from 'react';
import type { PhotoAlbum, Video, MediaItem } from './MediaTypes';

const MediaGallery: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'photos' | 'videos' | 'events'>('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState('');

  // Sample data - replace with actual API calls
  const photoAlbums: PhotoAlbum[] = [
    {
      id: '1',
      type: 'photos',
      title: 'بطولة كرة القدم 2024',
      imageUrl: '/api/placeholder/600/400',
      count: '45 صورة',
      date: '04 ديسمبر 2024'
    },
    {
      id: '2',
      type: 'photos',
      title: 'يوم رياضي للعائلات',
      imageUrl: '/api/placeholder/600/400',
      count: '32 صورة',
      date: '28 نوفمبر 2024'
    },
    {
      id: '3',
      type: 'photos',
      title: 'افتتاح مسبح النادي الجديد',
      imageUrl: '/api/placeholder/600/400',
      count: '58 صورة',
      date: '15 نوفمبر 2024'
    },
    {
      id: '4',
      type: 'photos',
      title: 'تدريبات فريق السباحة',
      imageUrl: '/api/placeholder/600/400',
      count: '27 صورة',
      date: '10 نوفمبر 2024'
    },
    {
      id: '5',
      type: 'photos',
      title: 'بطولة كرة السلة للناشئين',
      imageUrl: '/api/placeholder/600/400',
      count: '41 صورة',
      date: '05 نوفمبر 2024'
    },
    {
      id: '6',
      type: 'photos',
      title: 'احتفالية اليوم الرياضي',
      imageUrl: '/api/placeholder/600/400',
      count: '63 صورة',
      date: '01 نوفمبر 2024'
    }
  ];

  const videos: Video[] = [
    {
      id: '1',
      type: 'videos',
      title: 'أبرز لحظات المباراة النهائية',
      description: 'شاهد أفضل اللحظات من المباراة النهائية لبطولة النادي',
      imageUrl: '/api/placeholder/600/400',
      duration: '05:24'
    },
    {
      id: '2',
      type: 'videos',
      title: 'تدريبات فريق السباحة',
      description: 'جولة داخل تدريبات فريق السباحة المحترف',
      imageUrl: '/api/placeholder/600/400',
      duration: '03:45'
    },
    {
      id: '3',
      type: 'videos',
      title: 'جولة في مرافق النادي',
      description: 'تعرف على جميع مرافق وخدمات نادي حلوان',
      imageUrl: '/api/placeholder/600/400',
      duration: '08:12'
    },
    {
      id: '4',
      type: 'videos',
      title: 'لقاء مع بطل الجمباز',
      description: 'حوار خاص مع بطل الجمباز في نادي حلوان',
      imageUrl: '/api/placeholder/600/400',
      duration: '04:30'
    },
    {
      id: '5',
      type: 'videos',
      title: 'اليوم الرياضي للعائلات',
      description: 'ملخص فعاليات اليوم الرياضي المفتوح',
      imageUrl: '/api/placeholder/600/400',
      duration: '06:18'
    },
    {
      id: '6',
      type: 'videos',
      title: 'افتتاح الملعب الجديد',
      description: 'لحظات افتتاح الملعب الرياضي الجديد',
      imageUrl: '/api/placeholder/600/400',
      duration: '02:55'
    }
  ];

  const allMedia: MediaItem[] = [...photoAlbums, ...videos];

  const filteredMedia = activeTab === 'all' 
    ? allMedia 
    : allMedia.filter(item => item.type === activeTab);

  const openLightbox = (imageUrl: string) => {
    setLightboxImage(imageUrl);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const handleVideoPlay = (title: string) => {
    alert(`سيتم تشغيل الفيديو: ${title}`);
  };

  // Close lightbox with ESC key
  useEffect(() => {
    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && lightboxOpen) {
        closeLightbox();
      }
    };

    document.addEventListener('keydown', handleEscKey);
    return () => {
      document.removeEventListener('keydown', handleEscKey);
    };
  }, [lightboxOpen]);

  return (
    <div className="bg-gray-50" dir="rtl">
      {/* Hero Section */}
      <HeroSection />
      
      {/* Tabs Section */}
      <TabsSection activeTab={activeTab} onTabChange={setActiveTab} />
      
      {/* Media Grid */}
      <MediaGrid 
        filteredMedia={filteredMedia}
        photoAlbums={photoAlbums}
        videos={videos}
        activeTab={activeTab}
        onImageClick={openLightbox}
        onVideoPlay={handleVideoPlay}
      />
      
      {/* Lightbox */}
      <Lightbox 
        isOpen={lightboxOpen}
        imageUrl={lightboxImage}
        onClose={closeLightbox}
      />
    </div>
  );
};

// Hero Section Component
const HeroSection: React.FC = () => (
  <section className="relative overflow-hidden bg-[#0e1c38] hero-pattern">
    <div className="gradient-overlay">
      <div className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
            معرض الوسائط
          </h1>
          <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
            شاهد أجمل اللحظات والإنجازات من نادي حلوان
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
);

// Tabs Section Component
interface TabsSectionProps {
  activeTab: string;
  onTabChange: (tab: 'all' | 'photos' | 'videos' | 'events') => void;
}

const TabsSection: React.FC<TabsSectionProps> = ({ activeTab, onTabChange }) => (
  <section className="py-8 bg-white border-b border-gray-200 sticky top-0 z-40">
    <div className="container mx-auto px-4">
      <div className="flex items-center justify-center gap-4 flex-wrap">
        {[
          { id: 'all', label: 'الكــل' },
          { id: 'photos', label: 'الصور' },
          { id: 'videos', label: 'الفيديوهات' },
          { id: 'events', label: 'الفعاليات' }
        ].map(tab => (
          <button
            key={tab.id}
            className={`tab-btn px-8 py-3 rounded-full font-bold text-lg transition-all duration-300 ${
              activeTab === tab.id 
                ? 'active bg-[#0A1A44] text-white' 
                : 'bg-gray-100 hover:bg-gray-200'
            }`}
            onClick={() => onTabChange(tab.id as any)}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  </section>
);

// Media Grid Component
interface MediaGridProps {
  filteredMedia: MediaItem[];
  photoAlbums: PhotoAlbum[];
  videos: Video[];
  activeTab: string;
  onImageClick: (imageUrl: string) => void;
  onVideoPlay: (title: string) => void;
}

const MediaGrid: React.FC<MediaGridProps> = ({
  filteredMedia,
  photoAlbums,
  videos,
  activeTab,
  onImageClick,
  onVideoPlay
}) => (
  <section className="py-16 bg-gray-50">
    <div className="container mx-auto px-4">
      {/* Photo Albums Section */}
      {(activeTab === 'all' || activeTab === 'photos') && (
        <div className="mb-16">
          <SectionHeader title="ألبومات الصور" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {photoAlbums.map(album => (
              <MediaCard
                key={album.id}
                item={album}
                onImageClick={onImageClick}
                onVideoPlay={onVideoPlay}
              />
            ))}
          </div>
        </div>
      )}

      {/* Videos Section */}
      {(activeTab === 'all' || activeTab === 'videos') && (
        <div className="mb-16">
          <SectionHeader title="الفيديوهات" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map(video => (
              <MediaCard
                key={video.id}
                item={video}
                onImageClick={onImageClick}
                onVideoPlay={onVideoPlay}
              />
            ))}
          </div>
        </div>
      )}

      {/* Load More Button */}
      <div className="text-center mt-12">
        <button className="bg-gradient-to-r from-[#0e1c38] to-[#0A1A44] hover:from-[#0A1A44] hover:to-[#0e1c38] text-white px-10 py-4 rounded-full font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105">
          عرض المزيد
        </button>
      </div>
    </div>
  </section>
);

// Section Header Component
const SectionHeader: React.FC<{ title: string }> = ({ title }) => (
  <div className="mb-8">
    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{title}</h2>
    <div className="h-1 w-20 bg-[#FDBF00] rounded-full"></div>
  </div>
);

// Media Card Component
interface MediaCardProps {
  item: MediaItem;
  onImageClick: (imageUrl: string) => void;
  onVideoPlay: (title: string) => void;
}

const MediaCard: React.FC<MediaCardProps> = ({ item, onImageClick, onVideoPlay }) => {
  const isVideo = item.type === 'videos';
  const album = item as PhotoAlbum;
  const video = item as Video;

  return (
    <div className="media-card bg-white rounded-3xl shadow-lg overflow-hidden">
      <div 
        className={`relative h-64 overflow-hidden ${isVideo ? 'group' : ''}`}
        onClick={() => !isVideo && onImageClick(item.imageUrl)}
      >
        <img 
          src={item.imageUrl} 
          alt={item.title}
          className="media-image w-full h-full object-cover"
        />
        
        {isVideo ? (
          <>
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <div 
                className="play-icon w-20 h-20 bg-[#FDBF00] rounded-full flex items-center justify-center shadow-2xl cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  onVideoPlay(item.title);
                }}
              >
                <svg className="w-10 h-10 text-[#0A1A44] mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z"/>
                </svg>
              </div>
            </div>
            <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-bold">
              {video.duration}
            </div>
          </>
        ) : (
          <>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
            <div className="absolute bottom-6 right-6 left-6 text-white">
              <h3 className="text-2xl font-bold mb-2">{album.title}</h3>
              <div className="flex items-center gap-4 text-sm">
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd"/>
                  </svg>
                  {album.count}
                </span>
                <span>{album.date}</span>
              </div>
            </div>
          </>
        )}
      </div>
      
      {isVideo && (
        <div className="p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-2">{video.title}</h3>
          <p className="text-gray-600 text-sm">{video.description}</p>
        </div>
      )}
    </div>
  );
};

// Lightbox Component
interface LightboxProps {
  isOpen: boolean;
  imageUrl: string;
  onClose: () => void;
}

const Lightbox: React.FC<LightboxProps> = ({ isOpen, imageUrl, onClose }) => {
  if (!isOpen) return null;

  return (
    <div 
      className="lightbox active"
      onClick={onClose}
    >
      <button 
        className="absolute top-8 left-8 text-white hover:text-[#FDBF00] transition-colors z-50"
        onClick={onClose}
      >
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>
      <img 
        src={imageUrl} 
        alt=""
        className="lightbox-content"
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  );
};

export default MediaGallery;