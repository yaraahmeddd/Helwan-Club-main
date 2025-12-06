import React, { useState } from 'react';
import { MapPin, Clock, Users, Calendar, ChevronRight, Filter } from 'lucide-react';

interface Sport {
  id: number;
  name: string;
  icon: string;
  description: string;
  color: string;
}

interface Branch {
  id: number;
  name: string;
  location: string;
  sportIds: number[];
}

interface Class {
  id: number;
  sportId: number;
  branchId: number;
  name: string;
  instructor: string;
  level: 'مبتدئ' | 'متوسط' | 'متقدم';
  days: string[];
  time: string;
  duration: string;
  capacity: number;
  enrolled: number;
}

const SportsBranchesSystem: React.FC = () => {
  const [selectedSport, setSelectedSport] = useState<Sport | null>(null);
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);
  const [viewMode, setViewMode] = useState<'sports' | 'branches' | 'classes'>('sports');

  const sports: Sport[] = [
    {
      id: 1,
      name: 'كرة القدم',
      icon: '⚽',
      description: 'تدريبات احترافية لكرة القدم لجميع الأعمار والمستويات',
      color: 'green'
    },
    {
      id: 2,
      name: 'السباحة',
      icon: '🏊',
      description: 'دروس سباحة من المبتدئين إلى المحترفين',
      color: 'blue'
    },
    {
      id: 3,
      name: 'الجيم',
      icon: '🏋️',
      description: 'تدريبات القوة واللياقة البدنية',
      color: 'red'
    },
    {
      id: 4,
      name: 'كرة السلة',
      icon: '🏀',
      description: 'تدريبات كرة السلة للفرق والأفراد',
      color: 'orange'
    },
    {
      id: 5,
      name: 'التنس',
      icon: '🎾',
      description: 'دروس تنس فردية وجماعية',
      color: 'yellow'
    },
    {
      id: 6,
      name: 'اليوجا',
      icon: '🧘',
      description: 'جلسات يوجا للاسترخاء واللياقة',
      color: 'purple'
    },
    {
      id: 7,
      name: 'الملاكمة',
      icon: '🥊',
      description: 'تدريبات الملاكمة والدفاع عن النفس',
      color: 'gray'
    },
    {
      id: 8,
      name: 'الكاراتيه',
      icon: '🥋',
      description: 'فنون القتال اليابانية التقليدية',
      color: 'indigo'
    }
  ];

  const branches: Branch[] = [
    {
      id: 1,
      name: 'فرع المعادي',
      location: 'المعادي، القاهرة',
      sportIds: [1, 2, 3, 4, 5, 6]
    },
    {
      id: 2,
      name: 'فرع مدينة نصر',
      location: 'مدينة نصر، القاهرة',
      sportIds: [1, 3, 4, 6, 7, 8]
    },
    {
      id: 3,
      name: 'فرع الزمالك',
      location: 'الزمالك، القاهرة',
      sportIds: [2, 3, 5, 6, 7]
    },
    {
      id: 4,
      name: 'فرع الشيخ زايد',
      location: 'الشيخ زايد، الجيزة',
      sportIds: [1, 2, 3, 4, 5, 6, 7, 8]
    },
    {
      id: 5,
      name: 'فرع الإسكندرية',
      location: 'سموحة، الإسكندرية',
      sportIds: [1, 2, 3, 5, 6]
    }
  ];

  const classes: Class[] = [
    // كرة القدم
    { id: 1, sportId: 1, branchId: 1, name: 'تدريب كرة القدم للأطفال', instructor: 'أحمد سالم', level: 'مبتدئ', days: ['السبت', 'الإثنين', 'الأربعاء'], time: '04:00 م', duration: '90 دقيقة', capacity: 20, enrolled: 15 },
    { id: 2, sportId: 1, branchId: 2, name: 'فريق كرة القدم المتقدم', instructor: 'محمد حسن', level: 'متقدم', days: ['الأحد', 'الثلاثاء', 'الخميس'], time: '06:00 م', duration: '120 دقيقة', capacity: 22, enrolled: 20 },
    { id: 3, sportId: 1, branchId: 4, name: 'كرة القدم للناشئين', instructor: 'خالد علي', level: 'متوسط', days: ['السبت', 'الإثنين', 'الأربعاء'], time: '05:00 م', duration: '90 دقيقة', capacity: 18, enrolled: 12 },
    
    // السباحة
    { id: 4, sportId: 2, branchId: 1, name: 'سباحة للمبتدئين', instructor: 'سارة أحمد', level: 'مبتدئ', days: ['السبت', 'الثلاثاء'], time: '10:00 ص', duration: '60 دقيقة', capacity: 12, enrolled: 10 },
    { id: 5, sportId: 2, branchId: 3, name: 'سباحة متقدمة', instructor: 'نور الدين', level: 'متقدم', days: ['الأحد', 'الأربعاء'], time: '07:00 ص', duration: '60 دقيقة', capacity: 10, enrolled: 8 },
    { id: 6, sportId: 2, branchId: 4, name: 'سباحة للأطفال', instructor: 'مريم حسن', level: 'مبتدئ', days: ['السبت', 'الإثنين', 'الأربعاء'], time: '03:00 م', duration: '45 دقيقة', capacity: 15, enrolled: 15 },
    
    // الجيم
    { id: 7, sportId: 3, branchId: 1, name: 'تدريب القوة', instructor: 'عمرو مصطفى', level: 'متوسط', days: ['الأحد', 'الثلاثاء', 'الخميس'], time: '06:00 م', duration: '60 دقيقة', capacity: 15, enrolled: 12 },
    { id: 8, sportId: 3, branchId: 2, name: 'CrossFit', instructor: 'أحمد رضا', level: 'متقدم', days: ['السبت', 'الإثنين', 'الأربعاء'], time: '07:00 م', duration: '60 دقيقة', capacity: 12, enrolled: 11 },
    { id: 9, sportId: 3, branchId: 4, name: 'لياقة بدنية للمبتدئين', instructor: 'سمير كمال', level: 'مبتدئ', days: ['يومياً'], time: '08:00 ص', duration: '45 دقيقة', capacity: 20, enrolled: 16 },
    
    // كرة السلة
    { id: 10, sportId: 4, branchId: 1, name: 'كرة السلة للشباب', instructor: 'محمود فتحي', level: 'متوسط', days: ['السبت', 'الثلاثاء', 'الخميس'], time: '05:00 م', duration: '90 دقيقة', capacity: 16, enrolled: 14 },
    { id: 11, sportId: 4, branchId: 4, name: 'كرة السلة للمحترفين', instructor: 'طارق إبراهيم', level: 'متقدم', days: ['الأحد', 'الأربعاء'], time: '07:00 م', duration: '120 دقيقة', capacity: 14, enrolled: 12 },
    
    // التنس
    { id: 12, sportId: 5, branchId: 1, name: 'تنس فردي', instructor: 'ياسر محمد', level: 'متوسط', days: ['السبت', 'الإثنين'], time: '09:00 ص', duration: '60 دقيقة', capacity: 8, enrolled: 6 },
    { id: 13, sportId: 5, branchId: 4, name: 'تنس للمبتدئين', instructor: 'رامي أحمد', level: 'مبتدئ', days: ['الأحد', 'الثلاثاء', 'الخميس'], time: '04:00 م', duration: '60 دقيقة', capacity: 10, enrolled: 8 },
    
    // اليوجا
    { id: 14, sportId: 6, branchId: 1, name: 'يوجا الصباح', instructor: 'منى عبدالله', level: 'مبتدئ', days: ['السبت', 'الإثنين', 'الأربعاء'], time: '08:00 ص', duration: '60 دقيقة', capacity: 20, enrolled: 18 },
    { id: 15, sportId: 6, branchId: 3, name: 'يوجا المساء', instructor: 'سلمى حسن', level: 'متوسط', days: ['الأحد', 'الثلاثاء', 'الخميس'], time: '06:00 م', duration: '60 دقيقة', capacity: 15, enrolled: 13 },
    
    // الملاكمة
    { id: 16, sportId: 7, branchId: 2, name: 'ملاكمة للمبتدئين', instructor: 'كريم سمير', level: 'مبتدئ', days: ['السبت', 'الإثنين', 'الأربعاء'], time: '06:00 م', duration: '60 دقيقة', capacity: 12, enrolled: 10 },
    { id: 17, sportId: 7, branchId: 4, name: 'ملاكمة متقدمة', instructor: 'وليد طارق', level: 'متقدم', days: ['الأحد', 'الثلاثاء', 'الخميس'], time: '07:00 م', duration: '75 دقيقة', capacity: 10, enrolled: 9 },
    
    // الكاراتيه
    { id: 18, sportId: 8, branchId: 2, name: 'كاراتيه للأطفال', instructor: 'حسام الدين', level: 'مبتدئ', days: ['السبت', 'الإثنين', 'الأربعاء'], time: '04:00 م', duration: '60 دقيقة', capacity: 15, enrolled: 12 },
    { id: 19, sportId: 8, branchId: 4, name: 'كاراتيه متقدم', instructor: 'عادل محمود', level: 'متقدم', days: ['الأحد', 'الثلاثاء', 'الخميس'], time: '06:00 م', duration: '90 دقيقة', capacity: 12, enrolled: 10 }
  ];

  const getSportColor = (color: string) => {
    const colors: Record<string, string> = {
      green: 'bg-green-50 border-green-500 text-green-700',
      blue: 'bg-blue-50 border-blue-500 text-blue-700',
      red: 'bg-red-50 border-red-500 text-red-700',
      orange: 'bg-orange-50 border-orange-500 text-orange-700',
      yellow: 'bg-yellow-50 border-yellow-500 text-yellow-700',
      purple: 'bg-purple-50 border-purple-500 text-purple-700',
      gray: 'bg-gray-50 border-gray-500 text-gray-700',
      indigo: 'bg-indigo-50 border-indigo-500 text-indigo-700'
    };
    return colors[color] || colors.blue;
  };

  const getLevelColor = (level: string) => {
    switch(level) {
      case 'مبتدئ': return 'bg-green-100 text-green-700';
      case 'متوسط': return 'bg-blue-100 text-blue-700';
      case 'متقدم': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getBranchesForSport = (sportId: number) => {
    return branches.filter(branch => branch.sportIds.includes(sportId));
  };

  const getClassesForSportAndBranch = (sportId?: number, branchId?: number) => {
    return classes.filter(cls => 
      (!sportId || cls.sportId === sportId) && 
      (!branchId || cls.branchId === branchId)
    );
  };

  const getSportById = (sportId: number) => {
    return sports.find(sport => sport.id === sportId);
  };

  const getBranchById = (branchId: number) => {
    return branches.find(branch => branch.id === branchId);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4" dir="rtl">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">الرياضات والفروع</h1>
          <p className="text-gray-600">اكتشف جميع الرياضات المتاحة والفروع والحصص التدريبية</p>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-lg shadow-sm mb-4">
          <div className="flex border-b">
            <button
              onClick={() => {
                setViewMode('sports');
                setSelectedSport(null);
                setSelectedBranch(null);
              }}
              className={`flex-1 py-3 px-4 text-center font-medium transition-colors ${
                viewMode === 'sports'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              الرياضات المتاحة
            </button>
            <button
              onClick={() => {
                setViewMode('branches');
                setSelectedSport(null);
                setSelectedBranch(null);
              }}
              className={`flex-1 py-3 px-4 text-center font-medium transition-colors ${
                viewMode === 'branches'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              الفروع
            </button>
            <button
              onClick={() => {
                setViewMode('classes');
                setSelectedSport(null);
                setSelectedBranch(null);
              }}
              className={`flex-1 py-3 px-4 text-center font-medium transition-colors ${
                viewMode === 'classes'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              الحصص التدريبية
            </button>
          </div>
        </div>

        {/* Sports View */}
        {viewMode === 'sports' && !selectedSport && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {sports.map(sport => (
              <div
                key={sport.id}
                onClick={() => setSelectedSport(sport)}
                className={`cursor-pointer rounded-lg p-6 border-2 transition-all hover:shadow-lg ${getSportColor(sport.color)}`}
              >
                <div className="text-center">
                  <div className="text-6xl mb-3">{sport.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{sport.name}</h3>
                  <p className="text-sm opacity-80 mb-4">{sport.description}</p>
                  <div className="text-sm font-semibold">
                    {getBranchesForSport(sport.id).length} فرع متاح
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Sport Details with Branches */}
        {viewMode === 'sports' && selectedSport && (
          <div>
            <button
              onClick={() => setSelectedSport(null)}
              className="text-blue-600 hover:text-blue-700 mb-4 flex items-center gap-2"
            >
              ← العودة للرياضات
            </button>

            <div className={`rounded-lg p-6 border-2 mb-6 ${getSportColor(selectedSport.color)}`}>
              <div className="flex items-center gap-4 mb-4">
                <div className="text-8xl">{selectedSport.icon}</div>
                <div>
                  <h2 className="text-3xl font-bold mb-2">{selectedSport.name}</h2>
                  <p className="text-lg opacity-90">{selectedSport.description}</p>
                </div>
              </div>
            </div>

            {/* Branches offering this sport */}
            <h3 className="text-xl font-bold text-gray-900 mb-4">الفروع المتاحة</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              {getBranchesForSport(selectedSport.id).map(branch => (
                <div key={branch.id} className="bg-white rounded-lg shadow-sm p-4 border-2 border-gray-100 hover:border-blue-300 transition-all">
                  <h4 className="font-bold text-gray-900 text-lg mb-2">{branch.name}</h4>
                  <div className="flex items-center gap-2 text-gray-600 text-sm mb-3">
                    <MapPin className="w-4 h-4" />
                    <span>{branch.location}</span>
                  </div>
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition-colors">
                    عرض الحصص
                  </button>
                </div>
              ))}
            </div>

            {/* Classes for this sport */}
            <h3 className="text-xl font-bold text-gray-900 mb-4">الحصص التدريبية المتاحة</h3>
            <div className="space-y-4">
              {getClassesForSportAndBranch(selectedSport.id).map(cls => {
                const branch = getBranchById(cls.branchId);
                return (
                  <div key={cls.id} className="bg-white rounded-lg shadow-sm p-4 border-2 border-gray-100">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-bold text-gray-900 text-lg">{cls.name}</h4>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(cls.level)}`}>
                            {cls.level}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600 text-sm mb-2">
                          <MapPin className="w-4 h-4" />
                          <span>{branch?.name}</span>
                        </div>
                      </div>
                      <div className="text-left">
                        <div className="text-sm text-gray-600 mb-1">السعة</div>
                        <div className="text-lg font-bold text-blue-600">{cls.enrolled}/{cls.capacity}</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Users className="w-4 h-4" />
                        <span>{cls.instructor}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Clock className="w-4 h-4" />
                        <span>{cls.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Calendar className="w-4 h-4" />
                        <span>{cls.days.join(', ')}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Clock className="w-4 h-4" />
                        <span>{cls.duration}</span>
                      </div>
                    </div>
                    <button className="w-full mt-3 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition-colors">
                      احجز الآن
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Branches View */}
        {viewMode === 'branches' && !selectedBranch && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {branches.map(branch => (
              <div
                key={branch.id}
                onClick={() => setSelectedBranch(branch)}
                className="bg-white rounded-lg shadow-sm p-6 border-2 border-gray-100 hover:border-blue-300 hover:shadow-lg transition-all cursor-pointer"
              >
                <div className="text-4xl mb-3">🏢</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{branch.name}</h3>
                <div className="flex items-center gap-2 text-gray-600 text-sm mb-4">
                  <MapPin className="w-4 h-4" />
                  <span>{branch.location}</span>
                </div>
                <div className="border-t pt-3">
                  <div className="text-sm text-gray-600 mb-2">الرياضات المتاحة:</div>
                  <div className="flex flex-wrap gap-2">
                    {branch.sportIds.map(sportId => {
                      const sport = getSportById(sportId);
                      return sport ? (
                        <span key={sportId} className="text-2xl" title={sport.name}>
                          {sport.icon}
                        </span>
                      ) : null;
                    })}
                  </div>
                  <div className="text-sm font-semibold text-blue-600 mt-2">
                    {branch.sportIds.length} رياضة
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Branch Details */}
        {viewMode === 'branches' && selectedBranch && (
          <div>
            <button
              onClick={() => setSelectedBranch(null)}
              className="text-blue-600 hover:text-blue-700 mb-4 flex items-center gap-2"
            >
              ← العودة للفروع
            </button>

            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border-2 border-blue-200 mb-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="text-8xl">🏢</div>
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">{selectedBranch.name}</h2>
                  <div className="flex items-center gap-2 text-gray-600 text-lg">
                    <MapPin className="w-5 h-5" />
                    <span>{selectedBranch.location}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Sports available at this branch */}
            <h3 className="text-xl font-bold text-gray-900 mb-4">الرياضات المتاحة</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {selectedBranch.sportIds.map(sportId => {
                const sport = getSportById(sportId);
                return sport ? (
                  <div key={sport.id} className={`rounded-lg p-4 border-2 ${getSportColor(sport.color)}`}>
                    <div className="text-center">
                      <div className="text-5xl mb-2">{sport.icon}</div>
                      <h4 className="font-bold text-lg">{sport.name}</h4>
                    </div>
                  </div>
                ) : null;
              })}
            </div>

            {/* Classes at this branch */}
            <h3 className="text-xl font-bold text-gray-900 mb-4">الحصص التدريبية</h3>
            <div className="space-y-4">
              {getClassesForSportAndBranch(undefined, selectedBranch.id).map(cls => {
                const sport = getSportById(cls.sportId);
                return (
                  <div key={cls.id} className="bg-white rounded-lg shadow-sm p-4 border-2 border-gray-100">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-2xl">{sport?.icon}</span>
                          <h4 className="font-bold text-gray-900 text-lg">{cls.name}</h4>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(cls.level)}`}>
                            {cls.level}
                          </span>
                        </div>
                        <div className="text-sm text-gray-600">
                          {sport?.name}
                        </div>
                      </div>
                      <div className="text-left">
                        <div className="text-sm text-gray-600 mb-1">السعة</div>
                        <div className="text-lg font-bold text-blue-600">{cls.enrolled}/{cls.capacity}</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Users className="w-4 h-4" />
                        <span>{cls.instructor}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Clock className="w-4 h-4" />
                        <span>{cls.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Calendar className="w-4 h-4" />
                        <span>{cls.days.join(', ')}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Clock className="w-4 h-4" />
                        <span>{cls.duration}</span>
                      </div>
                    </div>
                    <button className="w-full mt-3 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition-colors">
                      احجز الآن
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* All Classes View */}
        {viewMode === 'classes' && (
          <div>
            <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
              <h2 className="text-lg font-bold text-gray-900 mb-3">تصفية الحصص</h2>
              <div className="flex flex-wrap gap-3">
                <select 
                  className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none"
                  onChange={(e) => {
                    const sportId = e.target.value ? parseInt(e.target.value) : undefined;
                    if (sportId) {
                      const sport = getSportById(sportId);
                      setSelectedSport(sport || null);
                    } else {
                      setSelectedSport(null);
                    }
                  }}
                >
                  <option value="">جميع الرياضات</option>
                  {sports.map(sport => (
                    <option key={sport.id} value={sport.id}>{sport.icon} {sport.name}</option>
                  ))}
                </select>
                <select 
                  className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none"
                  onChange={(e) => {
                    const branchId = e.target.value ? parseInt(e.target.value) : undefined;
                    if (branchId) {
                      const branch = getBranchById(branchId);
                      setSelectedBranch(branch || null);
                    } else {
                      setSelectedBranch(null);
                    }
                  }}
                >
                  <option value="">جميع الفروع</option>
                  {branches.map(branch => (
                    <option key={branch.id} value={branch.id}>{branch.name}</option>
                  ))}
                </select>
                {(selectedSport || selectedBranch) && (
                  <button
                    onClick={() => {
                      setSelectedSport(null);
                      setSelectedBranch(null);
                    }}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors"
                  >
                    إعادة تعيين
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-4">
              {getClassesForSportAndBranch(selectedSport?.id, selectedBranch?.id).map(cls => {
                const sport = getSportById(cls.sportId);
                const branch = getBranchById(cls.branchId);
                const availableSpots = cls.capacity - cls.enrolled;
                const isAlmostFull = availableSpots <= 3;
                
                return (
                  <div key={cls.id} className={`bg-white rounded-lg shadow-sm p-5 border-2 transition-all hover:shadow-md ${
                    isAlmostFull ? 'border-orange-200 bg-orange-50' : 'border-gray-100'
                  }`}>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-3xl">{sport?.icon}</span>
                          <div>
                            <h3 className="font-bold text-gray-900 text-xl">{cls.name}</h3>
                            <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                              <span className="font-medium">{sport?.name}</span>
                              <span>•</span>
                              <MapPin className="w-3 h-3" />
                              <span>{branch?.name}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getLevelColor(cls.level)}`}>
                            {cls.level}
                          </span>
                          {isAlmostFull && (
                            <span className="px-3 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-700">
                              أماكن محدودة ({availableSpots} متبقي)
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="text-left">
                        <div className="text-sm text-gray-600 mb-1">الأماكن المتاحة</div>
                        <div className="text-2xl font-bold text-blue-600 mb-2">
                          {cls.enrolled}/{cls.capacity}
                        </div>
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full transition-all ${
                              isAlmostFull ? 'bg-orange-500' : 'bg-blue-600'
                            }`}
                            style={{ width: `${(cls.enrolled / cls.capacity) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
                      <div className="bg-gray-50 rounded-lg p-3">
                        <div className="flex items-center gap-2 text-gray-600 mb-1">
                          <Users className="w-4 h-4" />
                          <span className="text-xs">المدرب</span>
                        </div>
                        <span className="font-semibold text-gray-900">{cls.instructor}</span>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3">
                        <div className="flex items-center gap-2 text-gray-600 mb-1">
                          <Clock className="w-4 h-4" />
                          <span className="text-xs">الوقت</span>
                        </div>
                        <span className="font-semibold text-gray-900">{cls.time}</span>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3">
                        <div className="flex items-center gap-2 text-gray-600 mb-1">
                          <Calendar className="w-4 h-4" />
                          <span className="text-xs">الأيام</span>
                        </div>
                        <span className="font-semibold text-gray-900">{cls.days.join(', ')}</span>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3">
                        <div className="flex items-center gap-2 text-gray-600 mb-1">
                          <Clock className="w-4 h-4" />
                          <span className="text-xs">المدة</span>
                        </div>
                        <span className="font-semibold text-gray-900">{cls.duration}</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button 
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-bold transition-colors"
                        disabled={cls.enrolled >= cls.capacity}
                      >
                        {cls.enrolled >= cls.capacity ? 'الحصة ممتلئة' : 'احجز الآن'}
                      </button>
                      <button className="px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors">
                        التفاصيل
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {getClassesForSportAndBranch(selectedSport?.id, selectedBranch?.id).length === 0 && (
              <div className="bg-white rounded-lg shadow-sm p-12 text-center">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">لا توجد حصص متاحة</h3>
                <p className="text-gray-600">جرب تغيير الفلاتر للعثور على حصص أخرى</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SportsBranchesSystem;