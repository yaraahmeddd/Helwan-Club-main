import { useState, useEffect, useRef } from "react";
import {
  Home,
  Users,
  CreditCard,
  Key,
  Calendar,
  DollarSign,
  FileText,
  CheckSquare,
  Settings,
  LogOut,
  Bell,
  Search,
  Menu,
  X,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  Clock,
  UserCheck,
  Download,
  ChevronDown,
  Activity,
  BarChart3
} from "lucide-react";
import Analytics from "./Analytics";

const AdminDashboard = () => {
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [chartPeriod, setChartPeriod] = useState("Month");
  
  // Refs for click outside detection
  const notificationsRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  // Close dropdowns when clicking outside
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

  // Responsive sidebar behavior
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Tier 1: Large, dominant KPI cards
  const tier1Stats = [
    {
      title: "الإيرادات الشهرية",
      value: "89,450",
      currency: "ج.م",
      change: "+24.8%",
      trend: "up",
      icon: DollarSign,
    },
    {
      title: "إجمالي الأعضاء",
      value: "1,234",
      change: "+12.5%",
      trend: "up",
      icon: Users,
    },
  ];

  // Tier 2: Medium KPI cards
  const tier2Stats = [
    {
      title: "تسجيلات اليوم",
      value: "89",
      change: "+8.2%",
      trend: "up",
      icon: UserCheck,
    },
    {
      title: "عضويات منتهية قريباً",
      value: "23",
      change: "-15.3%",
      trend: "down",
      icon: AlertCircle,
    },
  ];

  const recentActivities = [
    { type: "تسجيل عضو جديد", name: "أحمد محمد", time: "منذ 5 دقائق", status: "success" },
    { type: "تنبيه RFID", name: "بطاقة غير مصرح بها", time: "منذ 12 دقيقة", status: "warning" },
    { type: "تأكيد دفع", name: "سارة علي - 500 ج.م", time: "منذ 25 دقيقة", status: "success" },
    { type: "حجز معدات", name: "محمود حسن - خزانة 42", time: "منذ 1 ساعة", status: "info" },
    { type: "فشل معاملة", name: "كريم أحمد - 750 ج.م", time: "منذ 2 ساعة", status: "error" },
  ];

  const notifications = [
    { title: "23 عضوية ستنتهي خلال 7 أيام", time: "منذ 10 دقائق", unread: true },
    { title: "تم تسجيل 15 عضو جديد اليوم", time: "منذ 1 ساعة", unread: true },
    { title: "تنبيه: معدات الجيم تحتاج صيانة", time: "منذ 3 ساعات", unread: false },
    { title: "تقرير الإيرادات الشهري جاهز", time: "منذ 5 ساعات", unread: false },
  ];

  const menuGroups = [
    {
      group: "الرئيسية",
      items: [
        { id: "dashboard", label: "لوحة التحكم", icon: Home },
        { id: "analytics", label: "التحليلات", icon: BarChart3 },
      ],
    },
    {
      group: "الإدارة",
      items: [
        { id: "members", label: "الأعضاء", icon: Users },
        { id: "memberships", label: "أنواع العضويات", icon: CreditCard },
        { id: "rfid", label: "سجلات RFID", icon: Key },
        { id: "bookings", label: "الحجوزات", icon: Calendar },
        { id: "payments", label: "المدفوعات", icon: DollarSign },
        { id: "reports", label: "التقارير", icon: FileText },
        { id: "tasks", label: "المهام والموظفين", icon: CheckSquare },
      ],
    },
  ];

  const chartData = [
    { month: "يناير", value: 65 },
    { month: "فبراير", value: 72 },
    { month: "مارس", value: 68 },
    { month: "أبريل", value: 85 },
    { month: "مايو", value: 92 },
    { month: "يونيو", value: 88 },
  ];

  const renderDashboard = () => (
    <div className="space-y-8">
      {/* Tier 1: Large KPI Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {tier1Stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-8 border border-gray-100"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#0A1A44] rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-500 mb-1.5 leading-tight">{stat.title}</p>
                    <div className="flex items-baseline gap-2">
                      <p className="text-2xl font-bold text-gray-900 tracking-tight">{stat.value}</p>
                      {stat.currency && (
                        <span className="text-sm font-normal text-gray-500">{stat.currency}</span>
                      )}
                    </div>
                  </div>
                </div>
                <div
                  className={`flex items-center gap-1 text-sm font-semibold leading-none ${
                    stat.trend === "up" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {stat.trend === "up" ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  {stat.change}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tier 2: Medium KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {tier2Stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-6 border border-gray-100"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#0A1A44] rounded-lg flex items-center justify-center">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-500 mb-1.5 leading-tight">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900 tracking-tight">{stat.value}</p>
                  </div>
                </div>
                <div
                  className={`flex items-center gap-1 text-sm font-semibold leading-none ${
                    stat.trend === "up" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {stat.trend === "up" ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  {stat.change}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Attendance Trend */}
        <div className="bg-[#F4F6FA] rounded-xl shadow-md border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-1.5 leading-tight">اتجاه الحضور</h3>
              <p className="text-sm font-normal text-gray-500 leading-relaxed">متوسط الحضور الشهري</p>
            </div>
            <div className="flex items-center gap-2 bg-white rounded-lg border border-gray-200 p-1">
              {["Month", "Quarter", "Year"].map((period) => (
                <button
                  key={period}
                  onClick={() => setChartPeriod(period)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors leading-none ${
                    chartPeriod === period
                      ? "bg-[#0A1A44] text-white"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {period === "Month" ? "شهري" : period === "Quarter" ? "ربع سنوي" : "سنوي"}
                </button>
              ))}
            </div>
          </div>
          
          {/* Chart with grid lines */}
          <div className="relative h-64 bg-white rounded-lg p-4 border border-gray-200">
            {/* Grid lines */}
            <div className="absolute inset-0 p-4 flex flex-col justify-between">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="border-t border-gray-100"></div>
              ))}
            </div>
            
            {/* Bars */}
            <div className="relative h-full flex items-end justify-between gap-2">
              {chartData.map((item, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className="w-full bg-[#0A1A44] rounded-t-md hover:bg-[#0A1A44]/80 transition-all duration-300 cursor-pointer group relative"
                    style={{ height: `${item.value}%` }}
                    title={`${item.month}: ${item.value}%`}
                  >
                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 rounded-t-md transition-opacity"></div>
                  </div>
                  <span className="text-xs font-medium text-gray-600 leading-tight">{item.month}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Membership Growth */}
        <div className="bg-[#F4F6FA] rounded-xl shadow-md border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-1.5 leading-tight">نمو العضويات</h3>
              <p className="text-sm font-normal text-gray-500 leading-relaxed">توزيع أنواع العضويات</p>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-[#0A1A44] text-white rounded-lg hover:bg-[#0A1A44]/90 transition-colors text-sm font-semibold shadow-sm leading-none">
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">تصدير</span>
            </button>
          </div>

          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <div className="space-y-5">
              {[
                { label: "Bronze", color: "#CD7F32", value: 45, count: 450 },
                { label: "Silver", color: "#C0C0C0", value: 58, count: 584 },
                { label: "Gold", color: "#FFD700", value: 20, count: 200 },
              ].map((item, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-4 h-4 rounded-full shadow-sm" 
                        style={{ backgroundColor: item.color }}
                      ></div>
                      <span className="text-sm font-medium text-gray-700 leading-tight">{item.label}</span>
                    </div>
                    <span className="text-sm font-bold text-gray-900 leading-tight">{item.count}</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-500 shadow-sm" 
                      style={{ 
                        width: `${item.value}%`,
                        backgroundColor: item.color
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tier 3: Activity Logs */}
      <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-1.5 leading-tight">النشاطات الأخيرة</h3>
            <p className="text-sm font-normal text-gray-500 leading-relaxed">آخر 5 نشاطات في النظام</p>
          </div>
          <button className="text-sm font-semibold text-[#0A1A44] hover:text-[#0A1A44]/80 transition-colors leading-none">
            عرض الكل
          </button>
        </div>
        <div className="space-y-3">
          {recentActivities.map((activity, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 bg-[#F4F6FA] rounded-lg hover:bg-gray-50 transition-all duration-200 cursor-pointer border border-transparent hover:border-gray-200"
            >
              <div className="flex items-center gap-4 flex-1 min-w-0">
                <div
                  className={`w-2 h-2 rounded-full flex-shrink-0 ${
                    activity.status === "success"
                      ? "bg-green-500"
                      : activity.status === "warning"
                      ? "bg-orange-500"
                      : activity.status === "error"
                      ? "bg-red-500"
                      : "bg-blue-500"
                  }`}
                ></div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-gray-900 truncate leading-tight mb-0.5">{activity.type}</p>
                  <p className="text-sm font-normal text-gray-600 truncate leading-relaxed">{activity.name}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm font-normal text-gray-500 flex-shrink-0 leading-tight">
                <Clock className="w-4 h-4" />
                <span className="whitespace-nowrap">{activity.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F4F6FA]" dir="rtl">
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
              aria-label="Toggle sidebar"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <div className="flex items-center gap-3">
              <img src="/src/assets/logo.png" alt="Helwan University" className="w-12 h-12 object-contain" />
              <h1 className="text-lg font-bold text-gray-900 leading-tight">نادي حلوان</h1>
            </div>

            {/* Search */}
            <div className="hidden md:flex items-center gap-2 bg-[#F4F6FA] hover:bg-gray-50 px-3 py-1.5 rounded-lg w-64 transition-colors border border-gray-200 focus-within:border-[#0A1A44] focus-within:ring-1 focus-within:ring-[#0A1A44]/10">
              <Search className="w-4 h-4 text-gray-500 flex-shrink-0" />
              <input
                type="text"
                placeholder="ابحث..."
                className="bg-transparent flex-1 outline-none text-gray-700 text-sm font-normal placeholder-gray-400 leading-relaxed"
              />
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
                aria-label="Notifications"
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
                aria-label="Profile menu"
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
                  <button 
                    className="w-full px-4 py-2.5 text-right hover:bg-red-50 transition-colors flex items-center gap-3 text-sm font-medium text-red-600 leading-tight"
                    onClick={() => {
                      setProfileOpen(false);
                    }}
                  >
                    <LogOut className="w-4 h-4" />
                    <span>تسجيل الخروج</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <aside
        className={`fixed top-14 right-0 h-[calc(100vh-3.5rem)] bg-white border-l border-gray-200 shadow-lg transition-all duration-300 z-40 ${
          sidebarOpen ? "w-64 translate-x-0" : "w-0 translate-x-full"
        } overflow-hidden`}
      >
        <nav className="h-full flex flex-col p-6 overflow-y-auto">
          <div className="flex-1 space-y-8">
            {menuGroups.map((group, groupIndex) => (
              <div key={groupIndex}>
                <p className="text-xs font-bold text-gray-400 mb-4 px-2 uppercase tracking-wider leading-tight">{group.group}</p>
                <div className="space-y-2">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeMenu === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setActiveMenu(item.id);
                          if (window.innerWidth < 1024) {
                            setSidebarOpen(false);
                          }
                        }}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 font-medium text-sm relative leading-tight ${
                          isActive
                            ? "bg-[#0A1A44]/10 text-[#0A1A44]"
                            : "text-gray-700 hover:bg-[#F4F6FA]"
                        }`}
                      >
                        {isActive && (
                          <div className="absolute right-0 top-0 bottom-0 w-1 bg-[#FDBF00] rounded-l-full"></div>
                        )}
                        <Icon className="w-4 h-4 flex-shrink-0" />
                        <span className="text-right">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Settings fixed at bottom */}
          <div className="pt-6 border-t border-gray-200 mt-6">
            <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-700 hover:bg-[#F4F6FA] font-medium transition-all duration-200 text-sm leading-tight">
              <Settings className="w-4 h-4 flex-shrink-0" />
              <span className="text-right">الإعدادات</span>
            </button>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main
        className={`pt-16 transition-all duration-300 ${
          sidebarOpen ? "lg:mr-64" : "lg:mr-0"
        } px-8 py-6`}
      >
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-2.5 leading-tight tracking-tight">
              {menuGroups.flatMap((g) => g.items).find((m) => m.id === activeMenu)?.label || "لوحة التحكم"}
            </h2>
            <div className="h-0.5 w-16 bg-[#0A1A44] rounded-full"></div>
          </div>

          {activeMenu === "dashboard" && renderDashboard()}
          {activeMenu === "analytics" && <Analytics />}
          {activeMenu !== "dashboard" && activeMenu !== "analytics" && (
            <div className="bg-white rounded-xl shadow-md border border-gray-100 p-12 text-center">
              <div className="max-w-md mx-auto">
                <div className="w-20 h-20 bg-gray-100 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <Activity className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 leading-tight">قريباً</h3>
                <p className="text-sm font-normal text-gray-600 leading-relaxed">هذا القسم قيد التطوير وسيكون متاحاً قريباً</p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;