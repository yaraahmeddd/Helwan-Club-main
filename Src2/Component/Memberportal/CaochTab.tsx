import React, { useState } from 'react';
import { Calendar, Clock, MapPin, MessageCircle, Phone, ChevronLeft, ChevronRight, User } from 'lucide-react';

interface Coach {
  id: number;
  name: string;
  specialty: string;
  image: string;
  remainingSessions: number;
  totalSessions: number;
  phone: string;
}

interface Session {
  id: number;
  day: string;
  date: string;
  time: string;
  location: string;
  type: string;
}

interface MonthlySession {
  date: number;
  day: string;
  time: string;
  sessionName: string;
  location: string;
  status: 'done' | 'cancelled' | 'scheduled';
}

type SessionStatus = 'done' | 'cancelled' | 'scheduled';

const GymCoachFeature: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'schedule' | 'upcoming'>('schedule');
  const [selectedCoach, setSelectedCoach] = useState<number>(0);
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date(2024, 10)); // November 2024
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);

  const coaches: Coach[] = [
    {
      id: 1,
      name: 'أحمد محمود',
      specialty: 'تدريب شخصي وتغذية',
      image: '👨‍🏫',
      remainingSessions: 8,
      totalSessions: 12,
      phone: '+20 123 456 7890'
    },
    {
      id: 2,
      name: 'سارة أحمد',
      specialty: 'يوجا وبيلاتس',
      image: '👩‍🏫',
      remainingSessions: 5,
      totalSessions: 10,
      phone: '+20 123 456 7891'
    },
    {
      id: 3,
      name: 'محمد علي',
      specialty: 'كروس فيت وقوة',
      image: '👨‍💼',
      remainingSessions: 12,
      totalSessions: 15,
      phone: '+20 123 456 7892'
    }
  ];

  const upcomingSessions: Record<number, Session[]> = {
    0: [
      { id: 1, day: 'الأحد', date: '24 نوفمبر', time: '10:00 صباحاً', location: 'صالة الأثقال - الدور الأول', type: 'تدريب شخصي' },
      { id: 2, day: 'الثلاثاء', date: '26 نوفمبر', time: '11:30 صباحاً', location: 'منطقة الكارديو', type: 'تدريب شخصي' },
      { id: 3, day: 'الخميس', date: '28 نوفمبر', time: '10:00 صباحاً', location: 'صالة الأثقال - الدور الأول', type: 'تدريب شخصي' },
      { id: 4, day: 'السبت', date: '30 نوفمبر', time: '09:00 صباحاً', location: 'استوديو اليوجا', type: 'استشارة تغذية' }
    ],
    1: [
      { id: 5, day: 'الأحد', date: '24 نوفمبر', time: '02:00 مساءً', location: 'استوديو اليوجا', type: 'يوجا' },
      { id: 6, day: 'الثلاثاء', date: '26 نوفمبر', time: '03:00 مساءً', location: 'استوديو بيلاتس', type: 'بيلاتس' },
      { id: 7, day: 'الخميس', date: '28 نوفمبر', time: '02:00 مساءً', location: 'استوديو اليوجا', type: 'يوجا' }
    ],
    2: [
      { id: 8, day: 'الإثنين', date: '25 نوفمبر', time: '06:00 صباحاً', location: 'منطقة كروس فيت', type: 'كروس فيت' },
      { id: 9, day: 'الأربعاء', date: '27 نوفمبر', time: '06:00 صباحاً', location: 'منطقة كروس فيت', type: 'كروس فيت' },
      { id: 10, day: 'الجمعة', date: '29 نوفمبر', time: '07:00 صباحاً', location: 'صالة الأثقال', type: 'تدريب قوة' }
    ]
  };

  const monthlySchedule: Record<number, MonthlySession[]> = {
    0: [
      { date: 3, day: 'الأحد', time: '10:00 ص', sessionName: 'تدريب شخصي', location: 'صالة الأثقال - الدور الأول', status: 'done' },
      { date: 5, day: 'الثلاثاء', time: '11:30 ص', sessionName: 'تدريب كارديو', location: 'منطقة الكارديو', status: 'done' },
      { date: 7, day: 'الخميس', time: '10:00 ص', sessionName: 'تدريب شخصي', location: 'صالة الأثقال - الدور الأول', status: 'done' },
      { date: 9, day: 'السبت', time: '09:00 ص', sessionName: 'استشارة تغذية', location: 'استوديو اليوجا', status: 'done' },
      { date: 10, day: 'الأحد', time: '10:00 ص', sessionName: 'تدريب شخصي', location: 'صالة الأثقال - الدور الأول', status: 'done' },
      { date: 12, day: 'الثلاثاء', time: '11:30 ص', sessionName: 'تدريب كارديو', location: 'منطقة الكارديو', status: 'done' },
      { date: 14, day: 'الخميس', time: '10:00 ص', sessionName: 'تدريب شخصي', location: 'صالة الأثقال - الدور الأول', status: 'done' },
      { date: 16, day: 'السبت', time: '09:00 ص', sessionName: 'استشارة تغذية', location: 'استوديو اليوجا', status: 'done' },
      { date: 17, day: 'الأحد', time: '10:00 ص', sessionName: 'تدريب شخصي', location: 'صالة الأثقال - الدور الأول', status: 'cancelled' },
      { date: 19, day: 'الثلاثاء', time: '11:30 ص', sessionName: 'تدريب كارديو', location: 'منطقة الكارديو', status: 'cancelled' },
      { date: 21, day: 'الخميس', time: '10:00 ص', sessionName: 'تدريب شخصي', location: 'صالة الأثقال - الدور الأول', status: 'scheduled' },
      { date: 23, day: 'السبت', time: '09:00 ص', sessionName: 'استشارة تغذية', location: 'استوديو اليوجا', status: 'scheduled' },
      { date: 24, day: 'الأحد', time: '10:00 ص', sessionName: 'تدريب شخصي', location: 'صالة الأثقال - الدور الأول', status: 'scheduled' },
      { date: 26, day: 'الثلاثاء', time: '11:30 ص', sessionName: 'تدريب كارديو', location: 'منطقة الكارديو', status: 'scheduled' },
      { date: 28, day: 'الخميس', time: '10:00 ص', sessionName: 'تدريب شخصي', location: 'صالة الأثقال - الدور الأول', status: 'scheduled' },
      { date: 30, day: 'السبت', time: '09:00 ص', sessionName: 'استشارة تغذية', location: 'استوديو اليوجا', status: 'scheduled' }
    ],
    1: [
      { date: 3, day: 'الأحد', time: '02:00 م', sessionName: 'يوجا', location: 'استوديو اليوجا', status: 'done' },
      { date: 5, day: 'الثلاثاء', time: '03:00 م', sessionName: 'بيلاتس', location: 'استوديو بيلاتس', status: 'done' },
      { date: 7, day: 'الخميس', time: '02:00 م', sessionName: 'يوجا', location: 'استوديو اليوجا', status: 'done' },
      { date: 10, day: 'الأحد', time: '02:00 م', sessionName: 'يوجا', location: 'استوديو اليوجا', status: 'done' },
      { date: 12, day: 'الثلاثاء', time: '03:00 م', sessionName: 'بيلاتس', location: 'استوديو بيلاتس', status: 'done' },
      { date: 14, day: 'الخميس', time: '02:00 م', sessionName: 'يوجا', location: 'استوديو اليوجا', status: 'cancelled' },
      { date: 17, day: 'الأحد', time: '02:00 م', sessionName: 'يوجا', location: 'استوديو اليوجا', status: 'scheduled' },
      { date: 19, day: 'الثلاثاء', time: '03:00 م', sessionName: 'بيلاتس', location: 'استوديو بيلاتس', status: 'scheduled' },
      { date: 21, day: 'الخميس', time: '02:00 م', sessionName: 'يوجا', location: 'استوديو اليوجا', status: 'scheduled' },
      { date: 24, day: 'الأحد', time: '02:00 م', sessionName: 'يوجا', location: 'استوديو اليوجا', status: 'scheduled' },
      { date: 26, day: 'الثلاثاء', time: '03:00 م', sessionName: 'بيلاتس', location: 'استوديو بيلاتس', status: 'scheduled' },
      { date: 28, day: 'الخميس', time: '02:00 م', sessionName: 'يوجا', location: 'استوديو اليوجا', status: 'scheduled' }
    ],
    2: [
      { date: 4, day: 'الإثنين', time: '06:00 ص', sessionName: 'كروس فيت', location: 'منطقة كروس فيت', status: 'done' },
      { date: 6, day: 'الأربعاء', time: '06:00 ص', sessionName: 'كروس فيت', location: 'منطقة كروس فيت', status: 'done' },
      { date: 8, day: 'الجمعة', time: '07:00 ص', sessionName: 'تدريب قوة', location: 'صالة الأثقال', status: 'done' },
      { date: 11, day: 'الإثنين', time: '06:00 ص', sessionName: 'كروس فيت', location: 'منطقة كروس فيت', status: 'done' },
      { date: 13, day: 'الأربعاء', time: '06:00 ص', sessionName: 'كروس فيت', location: 'منطقة كروس فيت', status: 'done' },
      { date: 15, day: 'الجمعة', time: '07:00 ص', sessionName: 'تدريب قوة', location: 'صالة الأثقال', status: 'cancelled' },
      { date: 18, day: 'الإثنين', time: '06:00 ص', sessionName: 'كروس فيت', location: 'منطقة كروس فيت', status: 'cancelled' },
      { date: 20, day: 'الأربعاء', time: '06:00 ص', sessionName: 'كروس فيت', location: 'منطقة كروس فيت', status: 'scheduled' },
      { date: 22, day: 'الجمعة', time: '07:00 ص', sessionName: 'تدريب قوة', location: 'صالة الأثقال', status: 'scheduled' },
      { date: 25, day: 'الإثنين', time: '06:00 ص', sessionName: 'كروس فيت', location: 'منطقة كروس فيت', status: 'scheduled' },
      { date: 27, day: 'الأربعاء', time: '06:00 ص', sessionName: 'كروس فيت', location: 'منطقة كروس فيت', status: 'scheduled' },
      { date: 29, day: 'الجمعة', time: '07:00 ص', sessionName: 'تدريب قوة', location: 'صالة الأثقال', status: 'scheduled' }
    ]
  };

  const monthNames: string[] = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

  const changeMonth = (direction: number): void => {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(currentMonth.getMonth() + direction);
    setCurrentMonth(newMonth);
  };

  const getDaysInMonth = (): (number | null)[] => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    const days: (number | null)[] = [];
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  };

  const getSessionForDay = (day: number | null): MonthlySession | null => {
    if (!day) return null;
    return monthlySchedule[selectedCoach]?.find(session => session.date === day) || null;
  };

  const getSessionColor = (status: SessionStatus): string => {
    switch(status) {
      case 'done':
        return 'border-green-500 bg-green-50';
      case 'cancelled':
        return 'border-yellow-500 bg-yellow-50';
      case 'scheduled':
        return 'border-blue-500 bg-blue-50';
      default:
        return 'border-gray-100';
    }
  };

  const getTimeColor = (status: SessionStatus): string => {
    switch(status) {
      case 'done':
        return 'bg-green-600';
      case 'cancelled':
        return 'bg-yellow-500';
      case 'scheduled':
        return 'bg-blue-600';
      default:
        return 'bg-gray-600';
    }
  };

  const getTextColor = (status: SessionStatus): string => {
    switch(status) {
      case 'done':
        return 'text-green-700';
      case 'cancelled':
        return 'text-yellow-700';
      case 'scheduled':
        return 'text-blue-700';
      default:
        return 'text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-3 sm:p-4" dir="rtl">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0 mb-4">
            <h1 className="text-2xl font-bold text-gray-900">المدربون الخاصون</h1>
            <button className="text-blue-600 text-sm hover:text-blue-700 font-medium">إضافة مدرب</button>
          </div>
          
          {/* Coaches Selector */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
            {coaches.map((coach, index) => (
              <div
                key={coach.id}
                onClick={() => setSelectedCoach(index)}
                className={`cursor-pointer rounded-lg p-4 border-2 transition-all ${
                  selectedCoach === index
                    ? 'border-blue-500 bg-blue-50 shadow-md'
                    : 'border-gray-200 bg-white hover:border-blue-300'
                }`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="text-3xl">{coach.image}</div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900">{coach.name}</h3>
                    <p className="text-xs text-gray-600">{coach.specialty}</p>
                  </div>
                  {selectedCoach === index && (
                    <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  )}
                </div>
                <div className="bg-white rounded-lg p-2">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-600">الجلسات المتبقية</span>
                    <span className="text-sm font-bold text-blue-600">{coach.remainingSessions}/{coach.totalSessions}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div 
                      className="bg-blue-600 h-1.5 rounded-full transition-all"
                      style={{ width: `${(coach.remainingSessions / coach.totalSessions) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Selected Coach Actions */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
              <div className="flex items-center gap-3">
                <div className="text-4xl">{coaches[selectedCoach].image}</div>
                <div>
                  <h2 className="text-lg font-bold text-gray-900">{coaches[selectedCoach].name}</h2>
                  <p className="text-sm text-gray-600">{coaches[selectedCoach].specialty}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm transition-colors">
                  <Phone className="w-4 h-4" />
                  واتساب
                </button>
                <button className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm transition-colors">
                  <MessageCircle className="w-4 h-4" />
                  محادثة
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm mb-4">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('schedule')}
              className={`flex-1 py-3 px-4 text-center font-medium transition-colors ${
                activeTab === 'schedule'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              الجدول الشهري
            </button>
            <button
              onClick={() => setActiveTab('upcoming')}
              className={`flex-1 py-3 px-4 text-center font-medium transition-colors ${
                activeTab === 'upcoming'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              الجلسات القادمة
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6">
          {activeTab === 'schedule' && (
            <div>
              {/* Month Navigation */}
              <div className="flex items-center justify-between mb-6">
                <button
                  onClick={() => changeMonth(1)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <h3 className="text-xl font-bold text-gray-900">
                  {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                </h3>
                <button
                  onClick={() => changeMonth(-1)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              </div>

              {/* Calendar Grid */}
              <div className="overflow-x-auto">
                <div className="grid grid-cols-7 gap-2 min-w-[560px] sm:min-w-0">
                  {['السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'].map(day => (
                    <div key={day} className="text-center font-semibold text-gray-600 text-sm py-2">
                      {day}
                    </div>
                  ))}
                  {getDaysInMonth().map((day, index) => {
                    const session = getSessionForDay(day);
                    return (
                      <div
                        key={index}
                        className={`relative aspect-square p-2 rounded-lg border-2 transition-all ${
                          session
                            ? `${getSessionColor(session.status)} hover:shadow-lg cursor-pointer`
                            : day
                            ? 'border-gray-100 hover:bg-gray-50'
                            : 'border-transparent'
                        }`}
                        onMouseEnter={() => day && session && setHoveredDay(day)}
                        onMouseLeave={() => setHoveredDay(null)}
                      >
                        {day && (
                          <div className="h-full flex flex-col">
                            <span className={`text-sm font-semibold ${session ? getTextColor(session.status) : 'text-gray-700'}`}>
                              {day}
                            </span>
                            {session && (
                              <div className="mt-auto">
                                <div className={`${getTimeColor(session.status)} text-white text-[10px] px-1 py-0.5 rounded text-center`}>
                                  {session.time}
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                        
                        {/* Hover Tooltip */}
                        {session && hoveredDay === day && (
                          <div className="fixed z-50" style={{
                            left: '50%',
                            top: '50%',
                            transform: 'translate(-50%, -50%)'
                          }}>
                            <div className="bg-gray-900 text-white rounded-lg p-4 shadow-2xl w-80">
                              <div className="flex items-center gap-2 text-sm font-bold mb-3 border-b border-gray-700 pb-2">
                                <span>📋</span>
                                <span>{session.sessionName}</span>
                              </div>
                              <div className="space-y-2.5 text-sm">
                                <div className="flex items-center gap-2">
                                  <span>🕒</span>
                                  <span>{session.time}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span>📍</span>
                                  <span>{session.location}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span>👨‍🏫</span>
                                  <span>{coaches[selectedCoach].name}</span>
                                </div>
                                <div className="flex items-center gap-2 mt-3 pt-2 border-t border-gray-700">
                                  <span>✅</span>
                                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                                    session.status === 'done' ? 'bg-green-600' :
                                    session.status === 'cancelled' ? 'bg-yellow-600' :
                                    'bg-blue-600'
                                  }`}>
                                    {session.status === 'done' ? 'تم الإنجاز' :
                                     session.status === 'cancelled' ? 'ملغي' :
                                     'مجدول'}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3 sm:gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-500 rounded"></div>
                  <span>تم الإنجاز</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-yellow-500 rounded"></div>
                  <span>ملغي</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-blue-500 rounded"></div>
                  <span>مجدول</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'upcoming' && (
            <div className="space-y-4">
              {upcomingSessions[selectedCoach]?.map((session) => (
                <div
                  key={session.id}
                  className="border-2 border-gray-100 rounded-lg p-4 hover:border-blue-200 hover:bg-blue-50 transition-all"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">
                          {session.type}
                        </span>
                      </div>
                      <h3 className="font-semibold text-gray-900 text-lg">
                        {session.day} - {session.date}
                      </h3>
                    </div>
                    <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                      إلغاء
                    </button>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm">{session.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">{session.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <User className="w-4 h-4" />
                      <span className="text-sm">{coaches[selectedCoach].name}</span>
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <button className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-2">
                      <MessageCircle className="w-4 h-4" />
                      إرسال رسالة للمدرب
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="mt-4 bg-white rounded-lg shadow-sm p-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-medium transition-colors">
              حجز جلسة جديدة
            </button>
            <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 px-4 rounded-lg font-medium transition-colors">
              عرض السجل الكامل
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GymCoachFeature;