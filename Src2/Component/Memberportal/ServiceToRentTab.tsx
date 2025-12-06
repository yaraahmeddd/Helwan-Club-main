import React, { useState } from 'react';
import { Clock, DollarSign, Calendar, CheckCircle, History, MapPin, Users, Dumbbell } from 'lucide-react';

interface Service {
  id: number;
  name: string;
  type: 'court' | 'room' | 'equipment';
  icon: string;
  price: number;
  priceUnit: string;
  capacity?: string;
  description: string;
  image: string;
}

interface TimeSlot {
  id: number;
  time: string;
  available: boolean;
  price: number;
}

interface Booking {
  id: number;
  serviceName: string;
  date: string;
  time: string;
  price: number;
  status: 'completed' | 'upcoming' | 'cancelled';
}

const ServicesRental: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'services' | 'history'>('services');
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('2024-11-24');
  const [selectedTime, setSelectedTime] = useState<TimeSlot | null>(null);

  const services: Service[] = [
    {
      id: 1,
      name: 'ملعب تنس',
      type: 'court',
      icon: '🎾',
      price: 150,
      priceUnit: 'ساعة',
      capacity: '2-4 أشخاص',
      description: 'ملعب تنس احترافي مع إضاءة ليلية',
      image: '🏟️'
    },
    {
      id: 2,
      name: 'ملعب كرة سلة',
      type: 'court',
      icon: '🏀',
      price: 200,
      priceUnit: 'ساعة',
      capacity: '10 أشخاص',
      description: 'ملعب كرة سلة كامل مع مدرجات',
      image: '🏟️'
    },
    {
      id: 3,
      name: 'استوديو يوجا',
      type: 'room',
      icon: '🧘',
      price: 100,
      priceUnit: 'ساعة',
      capacity: '15 شخص',
      description: 'استوديو هادئ مع مرايا وإضاءة مريحة',
      image: '🏠'
    },
    {
      id: 4,
      name: 'غرفة اجتماعات',
      type: 'room',
      icon: '💼',
      price: 120,
      priceUnit: 'ساعة',
      capacity: '20 شخص',
      description: 'غرفة مجهزة بشاشة عرض ونظام صوت',
      image: '🏠'
    },
    {
      id: 5,
      name: 'دراجة كهربائية',
      type: 'equipment',
      icon: '🚴',
      price: 30,
      priceUnit: 'ساعة',
      capacity: '1 شخص',
      description: 'دراجة كهربائية حديثة مع شاشة',
      image: '⚙️'
    },
    {
      id: 6,
      name: 'جهاز مساج',
      type: 'equipment',
      icon: '💆',
      price: 50,
      priceUnit: 'ساعة',
      capacity: '1 شخص',
      description: 'جهاز مساج احترافي للاسترخاء',
      image: '⚙️'
    }
  ];

  const timeSlots: TimeSlot[] = [
    { id: 1, time: '08:00 - 09:00', available: true, price: 150 },
    { id: 2, time: '09:00 - 10:00', available: true, price: 150 },
    { id: 3, time: '10:00 - 11:00', available: false, price: 150 },
    { id: 4, time: '11:00 - 12:00', available: true, price: 150 },
    { id: 5, time: '12:00 - 01:00', available: true, price: 150 },
    { id: 6, time: '01:00 - 02:00', available: false, price: 150 },
    { id: 7, time: '02:00 - 03:00', available: true, price: 150 },
    { id: 8, time: '03:00 - 04:00', available: true, price: 150 },
    { id: 9, time: '04:00 - 05:00', available: true, price: 200 },
    { id: 10, time: '05:00 - 06:00', available: true, price: 200 },
    { id: 11, time: '06:00 - 07:00', available: false, price: 200 },
    { id: 12, time: '07:00 - 08:00', available: true, price: 200 }
  ];

  const bookingHistory: Booking[] = [
    { id: 1, serviceName: 'ملعب تنس', date: '2024-11-20', time: '10:00 - 11:00', price: 150, status: 'completed' },
    { id: 2, serviceName: 'استوديو يوجا', date: '2024-11-18', time: '02:00 - 03:00', price: 100, status: 'completed' },
    { id: 3, serviceName: 'ملعب كرة سلة', date: '2024-11-15', time: '06:00 - 07:00', price: 200, status: 'completed' },
    { id: 4, serviceName: 'دراجة كهربائية', date: '2024-11-25', time: '09:00 - 10:00', price: 30, status: 'upcoming' },
    { id: 5, serviceName: 'ملعب تنس', date: '2024-11-26', time: '04:00 - 05:00', price: 200, status: 'upcoming' },
    { id: 6, serviceName: 'غرفة اجتماعات', date: '2024-11-12', time: '11:00 - 12:00', price: 120, status: 'cancelled' }
  ];

  const handleBooking = () => {
    if (selectedService && selectedTime) {
      alert(`تم الحجز بنجاح!\n\nالخدمة: ${selectedService.name}\nالتاريخ: ${selectedDate}\nالوقت: ${selectedTime.time}\nالسعر: ${selectedTime.price} جنيه`);
      setSelectedService(null);
      setSelectedTime(null);
    }
  };

  const getServicesByType = (type: 'court' | 'room' | 'equipment') => {
    return services.filter(service => service.type === type);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4" dir="rtl">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">الخدمات والحجوزات</h1>
          <p className="text-gray-600">احجز الملاعب، الغرف، والمعدات بكل سهولة</p>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm mb-4">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('services')}
              className={`flex-1 py-3 px-4 text-center font-medium transition-colors ${
                activeTab === 'services'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              الخدمات المتاحة
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`flex-1 py-3 px-4 text-center font-medium transition-colors ${
                activeTab === 'history'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              سجل الحجوزات
            </button>
          </div>
        </div>

        {/* Content */}
        {activeTab === 'services' && !selectedService && (
          <div>
            {/* Courts Section */}
            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span>🏟️</span>
                <span>الملاعب</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {getServicesByType('court').map(service => (
                  <div
                    key={service.id}
                    className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-all cursor-pointer border-2 border-gray-100 hover:border-blue-300"
                    onClick={() => setSelectedService(service)}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="text-4xl">{service.icon}</div>
                        <div>
                          <h3 className="font-bold text-gray-900">{service.name}</h3>
                          <p className="text-xs text-gray-600">{service.description}</p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-gray-600">
                        <DollarSign className="w-4 h-4" />
                        <span>{service.price} جنيه / {service.priceUnit}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Users className="w-4 h-4" />
                        <span>{service.capacity}</span>
                      </div>
                    </div>
                    <button className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition-colors">
                      احجز الآن
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Rooms Section */}
            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span>🏠</span>
                <span>الغرف والاستوديوهات</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {getServicesByType('room').map(service => (
                  <div
                    key={service.id}
                    className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-all cursor-pointer border-2 border-gray-100 hover:border-blue-300"
                    onClick={() => setSelectedService(service)}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="text-4xl">{service.icon}</div>
                        <div>
                          <h3 className="font-bold text-gray-900">{service.name}</h3>
                          <p className="text-xs text-gray-600">{service.description}</p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-gray-600">
                        <DollarSign className="w-4 h-4" />
                        <span>{service.price} جنيه / {service.priceUnit}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Users className="w-4 h-4" />
                        <span>{service.capacity}</span>
                      </div>
                    </div>
                    <button className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition-colors">
                      احجز الآن
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Equipment Section */}
            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span>⚙️</span>
                <span>المعدات</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {getServicesByType('equipment').map(service => (
                  <div
                    key={service.id}
                    className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-all cursor-pointer border-2 border-gray-100 hover:border-blue-300"
                    onClick={() => setSelectedService(service)}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="text-4xl">{service.icon}</div>
                        <div>
                          <h3 className="font-bold text-gray-900">{service.name}</h3>
                          <p className="text-xs text-gray-600">{service.description}</p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-gray-600">
                        <DollarSign className="w-4 h-4" />
                        <span>{service.price} جنيه / {service.priceUnit}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Users className="w-4 h-4" />
                        <span>{service.capacity}</span>
                      </div>
                    </div>
                    <button className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition-colors">
                      احجز الآن
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Booking Details */}
        {activeTab === 'services' && selectedService && (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <button
              onClick={() => {
                setSelectedService(null);
                setSelectedTime(null);
              }}
              className="text-blue-600 hover:text-blue-700 mb-4 flex items-center gap-2"
            >
              ← العودة للخدمات
            </button>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Service Info */}
              <div>
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 mb-4">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-6xl">{selectedService.icon}</div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">{selectedService.name}</h2>
                      <p className="text-gray-600">{selectedService.description}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white rounded-lg p-3">
                      <div className="flex items-center gap-2 text-gray-600 mb-1">
                        <DollarSign className="w-4 h-4" />
                        <span className="text-xs">السعر</span>
                      </div>
                      <span className="text-lg font-bold text-blue-600">{selectedService.price} جنيه</span>
                      <span className="text-xs text-gray-600"> / {selectedService.priceUnit}</span>
                    </div>
                    <div className="bg-white rounded-lg p-3">
                      <div className="flex items-center gap-2 text-gray-600 mb-1">
                        <Users className="w-4 h-4" />
                        <span className="text-xs">السعة</span>
                      </div>
                      <span className="text-lg font-bold text-gray-900">{selectedService.capacity}</span>
                    </div>
                  </div>
                </div>

                {/* Date Selector */}
                <div className="mb-4">
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    اختر التاريخ
                  </label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Time Slots */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">الأوقات المتاحة</h3>
                <div className="grid grid-cols-2 gap-3 max-h-96 overflow-y-auto">
                  {timeSlots.map(slot => (
                    <button
                      key={slot.id}
                      disabled={!slot.available}
                      onClick={() => setSelectedTime(slot)}
                      className={`p-3 rounded-lg border-2 transition-all ${
                        !slot.available
                          ? 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed'
                          : selectedTime?.id === slot.id
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-200 hover:border-blue-300 text-gray-900'
                      }`}
                    >
                      <div className="text-sm font-semibold">{slot.time}</div>
                      {slot.available && (
                        <div className="text-xs text-gray-600 mt-1">{slot.price} جنيه</div>
                      )}
                      {!slot.available && (
                        <div className="text-xs text-red-500 mt-1">محجوز</div>
                      )}
                    </button>
                  ))}
                </div>

                {/* Booking Summary */}
                {selectedTime && (
                  <div className="mt-6 bg-blue-50 rounded-lg p-4 border-2 border-blue-200">
                    <h4 className="font-bold text-gray-900 mb-3">ملخص الحجز</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">الخدمة:</span>
                        <span className="font-semibold">{selectedService.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">التاريخ:</span>
                        <span className="font-semibold">{selectedDate}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">الوقت:</span>
                        <span className="font-semibold">{selectedTime.time}</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-blue-300">
                        <span className="text-gray-900 font-bold">المجموع:</span>
                        <span className="text-blue-600 font-bold text-lg">{selectedTime.price} جنيه</span>
                      </div>
                    </div>
                    <button
                      onClick={handleBooking}
                      className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-bold transition-colors flex items-center justify-center gap-2"
                    >
                      <CheckCircle className="w-5 h-5" />
                      احجز وادفع الآن
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Booking History */}
        {activeTab === 'history' && (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <History className="w-6 h-6" />
              <span>سجل الحجوزات</span>
            </h2>
            <div className="space-y-4">
              {bookingHistory.map(booking => (
                <div
                  key={booking.id}
                  className={`border-2 rounded-lg p-4 ${
                    booking.status === 'completed'
                      ? 'border-green-200 bg-green-50'
                      : booking.status === 'upcoming'
                      ? 'border-blue-200 bg-blue-50'
                      : 'border-gray-200 bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">{booking.serviceName}</h3>
                      <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{booking.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{booking.time}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-left">
                      <div className="text-2xl font-bold text-blue-600 mb-1">{booking.price} جنيه</div>
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                          booking.status === 'completed'
                            ? 'bg-green-600 text-white'
                            : booking.status === 'upcoming'
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-600 text-white'
                        }`}
                      >
                        {booking.status === 'completed' ? 'مكتمل' : booking.status === 'upcoming' ? 'قادم' : 'ملغي'}
                      </span>
                    </div>
                  </div>
                  {booking.status === 'upcoming' && (
                    <div className="flex gap-2 mt-3 pt-3 border-t border-blue-200">
                      <button className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-medium transition-colors">
                        إلغاء الحجز
                      </button>
                      <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition-colors">
                        تعديل الحجز
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ServicesRental;