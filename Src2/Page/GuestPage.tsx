// src/components/MemberPortal.tsx
import React, { useState, useEffect, useRef } from "react";
import Bookings from "../Component/Memberportal/Bookings";
import { Bell, Menu, X, ChevronDown, Settings } from "lucide-react";


const tabs = [
  { id: "Dashboard", label: "لوحة التحكم" },
  { id: "Bookings", label: "الحجوزات" },
] as const;

interface MemberData {
  name?: string;
  memberId?: string;
  photo?: string;
  id?: string;
  membership_type?: string;
  membershipType?: string;
  membership?: string;
  end_date?: string;
  endDate?: string;
  expiry_date?: string;
  expiryDate?: string;
  expiration_date?: string;
  expirationDate?: string;
  points_balance?: number;
  pointsBalance?: number;
  reward_points?: number;
  rewardPoints?: number;
  points?: number;
  // Handle variations in API response
  [key: string]: any;
}

interface ActivityData {
  activity_id: number;
  activity_name: string;
  status: string;
  created_at: string;
  category?: string;
  description?: string;
  is_active?: number;
}

const GuestPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]["id"]>(tabs[0].id);
  const [memberData, setMemberData] = useState<MemberData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activities, setActivities] = useState<ActivityData[]>([]);
  const [activitiesLoading, setActivitiesLoading] = useState(true);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const notificationsRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const notifications = [
    { title: "تم تأكيد الحجز", time: "قبل دقيقة", unread: true },
    { title: "انتهاء عضوية قريباً", time: "منذ ساعة", unread: false }
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setNotificationsOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileOpen(false);
      }
    };

    if (notificationsOpen || profileOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [notificationsOpen, profileOpen]);

  useEffect(() => {
    const fetchMemberData = async () => {
      try {
        setLoading(true);

        const response = await fetch("https://api.npoint.io/f38b7fbb39f9ba38288a");
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Log the API response for debugging
        console.log("API Response:", data);
        
        // Handle different API response structures
        let member: MemberData | null = null;
        
        if (Array.isArray(data)) {
          // If response is an array, use the first member
          member = data[0] || null;
        } else if (data && typeof data === 'object') {
          // If response is an object, check if it has member data directly
          // or if it's nested (e.g., data.member, data.user, etc.)
          if (data.name || data.memberId || data.photo || data.id) {
            member = data;
          } else if (data.member) {
            member = data.member;
          } else if (data.user) {
            member = data.user;
          } else if (data.data) {
            member = data.data;
          } else {
            // If no member data found, log a warning
            console.warn("API response does not contain expected member data fields (name, memberId, photo). Response:", data);
          }
        }
        
        setMemberData(member);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch member data");
        console.error("Error fetching member data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchMemberData();
  }, []);

  // Fetch activities/bookings data
  useEffect(() => {
    const fetchActivities = async () => {
      try {
        setActivitiesLoading(true);
        const response = await fetch("https://api.npoint.io/3d54d9d1e83ec731c10b");
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Log the API response for debugging
        console.log("Activities API Response:", data);
        
        // Handle different API response structures
        let activitiesData: ActivityData[] = [];
        if (Array.isArray(data)) {
          activitiesData = data;
        } else if (data && typeof data === 'object') {
          if (Array.isArray(data.data)) {
            activitiesData = data.data;
          } else if (data.activities && Array.isArray(data.activities)) {
            activitiesData = data.activities;
          }
        }
        
        setActivities(activitiesData);
      } catch (err) {
        console.error("Error fetching activities:", err);
        setActivities([]);
      } finally {
        setActivitiesLoading(false);
      }
    };

    fetchActivities();
  }, []);

  // Helper function to get initials from name
  const getInitials = (name: string | undefined): string => {
    if (!name) return "U";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };


  // Get member name
  const getMemberName = (): string => {
    if (loading) return "جار التحميل...";
    if (!memberData) return "العضو";
    return memberData.name || "العضو";
  };

  // Get member photo
  const getMemberPhoto = (): string | undefined => {
    if (!memberData) return undefined;
    return memberData.photo || memberData.photoUrl || memberData.photo_url || memberData.image || memberData.avatar;
  };

  // Format activity date from created_at
  const formatActivityDate = (dateString: string): string => {
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) {
        return dateString;
      }
      // Format as "MMM DD, YYYY, HH:MM AM/PM"
      return date.toLocaleDateString('ar-EG', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      });
    } catch (error) {
      return dateString;
    }
  };

  // Get status color class
  const getStatusColor = (status: string): string => {
    const statusLower = status.toLowerCase();
    if (statusLower === 'confirmed') {
      return 'bg-green-100 text-green-700';
    } else if (statusLower === 'pending') {
      return 'bg-yellow-100 text-yellow-700';
    } else if (statusLower === 'cancelled') {
      return 'bg-red-100 text-red-700';
    }
    return 'bg-gray-100 text-gray-700';
  };

  const translateStatusLabel = (status: string): string => {
    const statusLower = status.toLowerCase();
    if (statusLower === 'confirmed') return 'مؤكد';
    if (statusLower === 'pending') return 'قيد الانتظار';
    if (statusLower === 'cancelled') return 'ملغى';
    return status;
  };

  // Handle delete activity
  const handleDelete = async (activityId: number, activityName: string) => {
    // Show confirmation dialog
    const confirmed = window.confirm(
      `هل أنت متأكد من إلغاء "${activityName}"؟ لا يمكن التراجع عن هذا الإجراء.`
    );

    if (!confirmed) {
      return;
    }

    try {
      // TODO: If you have a delete API endpoint, uncomment and use this:
      // const response = await fetch(`https://api.npoint.io/YOUR_DELETE_ENDPOINT/${activityId}`, {
      //   method: 'DELETE',
      // });
      // if (!response.ok) {
      //   throw new Error('Failed to delete activity');
      // }

      // For now, remove from local state since npoint.io is read-only
      // In production, you would make an API call to delete the activity
      setActivities((prevActivities) =>
        prevActivities.filter((activity) => activity.activity_id !== activityId)
      );

      console.log(`Activity "${activityName}" (ID: ${activityId}) has been cancelled.`);
      
      // You can add a toast notification here if you have a toast library
      // toast.success(`Activity "${activityName}" has been cancelled successfully.`);
    } catch (error) {
      console.error('Error deleting activity:', error);
      alert('تعذر إلغاء النشاط. يرجى المحاولة مرة أخرى.');
      // You can add a toast notification here if you have a toast library
      // toast.error('Failed to cancel activity. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800" dir="rtl">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden transition-opacity duration-300"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Top Bar */}
      <header className="bg-white shadow-sm fixed top-0 left-0 right-0 z-50 border-b border-gray-200">
        <div className="flex items-center justify-between h-14 px-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="تبديل الشريط الجانبي"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <div className="flex items-center gap-3">
              <img src="/src/assets/logo.png" alt="شعار جامعة حلوان" className="w-12 h-12 object-contain" />
              <h1 className="text-lg font-bold text-gray-900 leading-tight">نادي حلوان</h1>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Notifications */}
            <div className="relative" ref={notificationsRef}>
              <button
                onClick={() => {
                  setNotificationsOpen(!notificationsOpen);
                  setProfileOpen(false);
                }}
                className="relative w-9 h-9 flex items-center justify-center hover:bg-gray-100 rounded-full transition-colors"
                aria-label="الإشعارات"
              >
                <Bell className="w-5 h-5 text-gray-700" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
              </button>

              {notificationsOpen && (
                <div className="absolute left-0 mt-2 w-80 bg-white rounded-xl shadow-xl py-2 max-h-96 overflow-y-auto border border-gray-200 z-50">
                  <div className="px-4 py-3 border-b border-gray-100 sticky top-0 bg-white">
                    <h3 className="text-sm font-semibold text-gray-900 leading-tight">الإشعارات</h3>
                  </div>
                  {notifications.length > 0 ? (
                    notifications.map((notif, index) => (
                      <div
                        key={index}
                        className={`px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors border-b border-gray-50 last:border-b-0 ${
                          notif.unread ? "bg-[#0A1A44]/5" : ""
                        }`}
                        onClick={() => setNotificationsOpen(false)}
                      >
                        <div className="flex items-start gap-2">
                          {notif.unread && (
                            <div className="w-2 h-2 bg-[#0A1A44] rounded-full mt-1.5 flex-shrink-0"></div>
                          )}
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-gray-900 leading-tight">{notif.title}</p>
                            <p className="text-xs font-normal text-gray-600 mt-1 leading-relaxed">{notif.time}</p>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="px-4 py-8 text-center text-sm font-normal text-gray-500 leading-relaxed">لا توجد إشعارات</div>
                  )}
                </div>
              )}
            </div>

            {/* Profile */}
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => {
                  setProfileOpen(!profileOpen);
                  setNotificationsOpen(false);
                }}
                className="flex items-center gap-2 p-1 hover:bg-gray-100 rounded-lg transition-colors"
                aria-label="قائمة الملف الشخصي"
              >
                <div className="w-8 h-8 bg-[#0A1A44] rounded-full flex items-center justify-center text-white font-bold text-sm shadow-sm">
                  م
                </div>
                <div className="hidden lg:block text-right">
                  <p className="text-sm font-bold text-gray-900 leading-tight">مني روي</p>
                  <p className="text-xs font-bold text-gray-600 leading-relaxed">مدير النظام</p>
                </div>
                <ChevronDown className={`w-4 h-4 text-gray-600 transition-transform duration-200 ${profileOpen ? 'rotate-180' : ''}`} />
              </button>

              {profileOpen && (
                <div className="absolute left-0 mt-2 w-56 bg-white rounded-xl shadow-xl py-2 border border-gray-200 z-50">
                  <button
                    className="w-full px-4 py-2.5 text-right hover:bg-gray-50 transition-colors flex items-center gap-3 text-sm leading-tight"
                    onClick={() => setProfileOpen(false)}
                  >
                    <Settings className="w-4 h-4 text-gray-600" />
                    <span className="text-gray-900 font-medium">الإعدادات</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <aside
        className={`fixed top-14 right-0 h-[calc(100vh-3.5rem)] bg-white border-l border-gray-200 shadow-lg transition-all duration-300 z-40 ${sidebarOpen ? "w-64 translate-x-0" : "w-0 translate-x-full"} overflow-hidden`}
      >
        <nav className="h-full flex flex-col p-6 overflow-y-auto">
          <div className="space-y-2">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    if (window.innerWidth < 1024) setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 text-sm font-medium relative ${
                    isActive ? "bg-[#0A1A44]/10 text-[#0A1A44]" : "text-gray-700 hover:bg-[#F4F6FA]"
                  }`}
                >
                  {isActive && (
                    <div className="absolute right-0 top-0 bottom-0 w-1 bg-[#FDBF00] rounded-l-full"></div>
                  )}
                  <span className="text-right">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </aside>

      {/* Main Container */}
      <div className={`transition-all duration-300 ${sidebarOpen ? "lg:mr-64 max-w-6xl mx-auto px-4" : "max-w-full mx-0 px-6"} pt-16 py-6`}>
        {/* Dashboard */}
        {activeTab === "Dashboard" && (
          <div>
            {/* Membership Card */}
            <div className="bg-gradient-to-r from-blue-600 to-slate-800 text-white rounded-xl p-6 mb-6 shadow-md relative">
              <div className="flex justify-between items-center mb-4">
                {/* Left side: club title with member photo + name under it */}
                <div className="flex flex-col gap-2">
                  <div className="text-2xl font-bold">نادي اللياقة</div>
                  <div className="flex items-center gap-3">
                    {loading ? (
                      <>
                        <div className="w-10 h-10 bg-gray-300 rounded-full border-2 border-white animate-pulse" />
                        <div className="h-4 w-24 bg-white/20 rounded animate-pulse" />
                      </>
                    ) : (
                      <>
                        <div className="relative">
                          {getMemberPhoto() ? (
                            <img
                              src={getMemberPhoto()}
                              alt={getMemberName()}
                              className="w-10 h-10 rounded-full border-2 border-white object-cover"
                            />
                          ) : (
                            <div className="w-10 h-10 bg-gray-300 rounded-full border-2 border-white flex items-center justify-center text-white font-bold text-sm">
                              {getInitials(getMemberName())}
                            </div>
                          )}
                        </div>
                        <div className="text-sm font-semibold">
                          {getMemberName()}
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Right side: QR code */}
                <div className="flex items-center gap-3">
                  <img
                    src="/src/assets/QR Code.png"
                    alt="QR Code"
                    className="w-21 h-21 bg-white p-1 rounded-lg shadow-sm"
                  />
                </div>
              </div>
            </div>
            
            {/* Bookings */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex justify-between items-center border-b pb-3 mb-4">
                <h2 className="text-lg font-bold text-gray-800">
                  الحجوزات القادمة
                </h2>
                <button className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md">
                  إنشاء حجز
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full border-collapse text-right">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="p-3 text-right">الخدمة</th>
                      <th className="p-3 text-right">التاريخ والوقت</th>
                      <th className="p-3 text-right">الحالة</th>
                      <th className="p-3 text-right">الإجراء</th>
                    </tr>
                  </thead>
                  <tbody>
                  {activitiesLoading ? (
                    <tr>
                      <td colSpan={4} className="p-3 text-center text-gray-500">
                        جارٍ تحميل الأنشطة...
                      </td>
                    </tr>
                  ) : activities.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="p-3 text-center text-gray-500">
                        لم يتم العثور على أنشطة
                      </td>
                    </tr>
                  ) : (
                    activities.map((activity) => (
                      <tr key={activity.activity_id} className="border-b hover:bg-gray-50">
                        <td className="p-3">{activity.activity_name}</td>
                        <td className="p-3">{formatActivityDate(activity.created_at)}</td>
                        <td className="p-3">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold shadow-sm ${getStatusColor(activity.status)}`}
                          >
                            {translateStatusLabel(activity.status)}
                          </span>
                        </td>
                        <td className="p-3 text-right">
                          <button
                            onClick={() => handleDelete(activity.activity_id, activity.activity_name)}
                            className={`px-3 py-1 rounded-md transition-colors duration-200 ${
                              activity.status.toLowerCase() === 'cancelled'
                                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                : 'bg-red-500 hover:bg-red-600 text-white'
                            }`}
                            disabled={activity.status.toLowerCase() === 'cancelled'}
                          >
                            {activity.status.toLowerCase() === 'cancelled' ? 'ملغى' : 'إلغاء'}
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}


        {/* Other Tabs */}
        {activeTab === "Bookings" && <Bookings />}
      </div>
    </div>
  );
};

export default GuestPage;
