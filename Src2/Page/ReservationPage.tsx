import React, { useState } from 'react';

const ReservationPage = () => {
  const [selectedActivity, setSelectedActivity] = useState('football');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('10:00');
  const [currentMonth, setCurrentMonth] = useState(new Date(2025, 9, 1)); // Start with October 2025

  const sportsAvailability = {
    football: [
      { day: 7, status: 'pending' },
      { day: 8, status: 'pending' },
      { day: 18, status: 'booked' },
      { day: 19, status: 'booked' },
      { day: 28, status: 'booked' },
    ],
    swimming: [
      { day: 10, status: 'pending' },
      { day: 11, status: 'pending' },
      { day: 20, status: 'booked' },
      { day: 21, status: 'booked' },
      { day: 29, status: 'booked' },
    ],
    tennis: [
      { day: 5, status: 'pending' },
      { day: 6, status: 'pending' },
      { day: 22, status: 'booked' },
      { day: 23, status: 'booked' },
      { day: 30, status: 'booked' },
    ],
  };

  const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

  const generateCalendar = (month, sport) => {
    const year = month.getFullYear();
    const monthIndex = month.getMonth();
    const daysInMonth = getDaysInMonth(year, monthIndex);
    const firstDay = getFirstDayOfMonth(year, monthIndex);
    const days = [];

    for (let i = 0; i < (firstDay + 6) % 7; i++) {
      days.push({ day: '', status: 'empty' });
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const sportData = sportsAvailability[sport] || [];
      const dayStatus = sportData.find(d => d.day === day)?.status || 'available';
      days.push({ day, status: dayStatus });
    }

    return days;
  };

  const handleDateSelect = (day) => {
    if (day) {
      const selected = `${day}/${currentMonth.getMonth() + 1}/${currentMonth.getFullYear()}`;
      setSelectedDate(selected);
    }
  };

  const handlePrevMonth = () => {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(newMonth.getMonth() - 1);
    if (newMonth.getMonth() >= 9) setCurrentMonth(newMonth); // Limit to 3 months (Oct, Nov, Dec 2025)
  };

  const handleNextMonth = () => {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(newMonth.getMonth() + 1);
    if (newMonth.getMonth() <= 11) setCurrentMonth(newMonth); // Limit to 3 months (Oct, Nov, Dec 2025)
  };

  const days = generateCalendar(currentMonth, selectedActivity);
  const monthName = currentMonth.toLocaleString('ar-EG', { month: 'long', year: 'numeric' });

  return (
    <div className="container mx-auto px-4 py-20">
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">الحجوزات</h2>
      <p className="text-center text-gray-600 mb-16 text-lg">احجز ملعبك أو نشاطك المفضل</p>
      <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-2xl p-10">
        <div>
          <label className="block text-gray-800 font-bold mb-3 text-lg">نوع النشاط</label>
          <select
            value={selectedActivity}
            onChange={(e) => setSelectedActivity(e.target.value)}
            className="w-full border-2 border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:border-[#0b2f8f] transition-colors text-lg appearance-none"
          >
            <option value="football">كرة القدم</option>
            <option value="swimming">السباحة</option>
            <option value="tennis">التنس</option>
          </select>
        </div>
        <div className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={handlePrevMonth}
              className="text-gray-600 hover:text-[#0b2f8f] transition-colors text-2xl disabled:opacity-50"
              disabled={currentMonth.getMonth() === 9}
            >
              &lt;
            </button>
            <h3 className="text-xl font-bold text-gray-900">{monthName}</h3>
            <button
              onClick={handleNextMonth}
              className="text-gray-600 hover:text-[#0b2f8f] transition-colors text-2xl disabled:opacity-50"
              disabled={currentMonth.getMonth() === 11}
            >
              &gt;
            </button>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center">
            {['الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت', 'الأحد'].map(day => (
              <span key={day} className="text-gray-500 text-sm">{day}</span>
            ))}
            {days.map((day, i) => (
              <button
                key={i}
                onClick={() => handleDateSelect(day.day)}
                className={`p-2 rounded text-sm transition-all duration-200 hover:shadow-md ${
                  day.status === 'available' ? 'bg-green-500 text-white hover:bg-green-600' :
                  day.status === 'pending' ? 'bg-[#ff9900] text-white hover:bg-[#e68900]' :
                  day.status === 'booked' ? 'bg-[#0e1c38] text-white hover:bg-[#07102a]' :
                  'bg-gray-200 cursor-default'
                }`}
                disabled={!day.day}
              >
                {day.day}
              </button>
            ))}
          </div>
          <div className="flex justify-between mt-4 text-sm text-gray-600">
            <span>متاح - أخضر</span>
            <span>قيد الانتظار - #ff9900</span>
            <span>محجوز - #0e1c38</span>
          </div>
        </div>
        <div className="mt-8">
          <label className="block text-gray-800 font-bold mb-3 text-lg">الوقت</label>
          <select
            value={selectedTime}
            onChange={(e) => setSelectedTime(e.target.value)}
            className="w-full border-2 border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:border-[#0b2f8f] transition-colors text-lg appearance-none"
          >
            <option value="10:00">10:00 AM</option>
            <option value="11:00">11:00 AM</option>
            <option value="12:00">12:00 AM</option>
            <option value="1:00">1:00 PM</option>
            <option value="2:00">2:00 PM</option>
            <option value="3:00">3:00 PM</option>
            <option value="4:00">4:00 PM</option>
            <option value="5:00">5:00 PM</option>
            <option value="6:00">6:00 PM</option>
            <option value="7:00">7:00 PM</option>
            <option value="8:00">PM 8:00</option>
          </select>
        </div>
        <button className="w-full bg-gradient-to-r from-[#0e1c38] to-[#0e1c38] hover:from-[#ff9900] hover:to-[#ffb400] text-white py-5 rounded-2xl font-bold text-lg mt-8 transition-all duration-200 shadow-lg hover:scale-102 hover:text-black">
          احجز الآن
        </button>
      </div>
    </div>
  );
};

export default ReservationPage;