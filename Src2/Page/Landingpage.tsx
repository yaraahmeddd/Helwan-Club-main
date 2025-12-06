// App.jsx
import { useState } from "react";
import { User, MapPin, Calendar, Clock, Star, Menu, X,} from "lucide-react";
import CalendarComponent from "../Component/CalendarComponent.jsx";
import ReservationPage from "./ReservationPage.js";
import ContactUs from "../Component/LandingPageComponents/ContactUs";
import LastNews from "../Component/LandingPageComponents/LastNews";
import MediaGallery from "../Component/LandingPageComponents/MediaGallery";
import branches from "../Component/LandingPageComponents/banches";
import BranchDetails from "./BranchDetails";
import Clubs from "../Component/LandingPageComponents/Clubs";
import SportDetailedPG from "./SportDetailedPG.js";

const App = () => {
  const [activeTab, setActiveTab] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [showAllBranches, setShowAllBranches] = useState(false);
  const [branchIndex, setBranchIndex] = useState(0);
  const [selectedBranch, setSelectedBranch] = useState<any>(null);
  const handleDateSelect = (date) => {
    setSelectedDate(date.toLocaleDateString('ar-EG'));
  };


  const testimonials = [
    {
      name: "عمر عبد الرحمن",
      rating: 5,
      text:
        "من اول تدريب وانا حاسس بتغيير كبير والحمدلله دلوقتي بقيت أعرف وضع الجسم والطريقة الصحيحة للتدريب."
    },
    {
      name: "يوسف السيد",
      rating: 5,
      text:
        "النادي هنا مش بس معدات، المدربين عندهم خبرة، والتركيز على النتيجة خلاني اتطور بسرعة."
    },
    {
      name: "منى خالد",
      rating: 5,
      text:
        "خدمات ممتازة، المكان نضيف، وحبيت الاهتمام بالتغذية وبرنامج التمرين."
    }
  ];

  const newsItems = [
    { id: 1, title: "نادي حلوان يتقالك مع محمد صلاح وساندو علي", image: "/api/placeholder/300/200" },
    { id: 2, title: "بطولة داخلية الاسبوع ده في فرع المعادي", image: "/api/placeholder/300/200" },
    { id: 3, title: "حملة تخفيضات على الاشتراكات السنوية", image: "/api/placeholder/300/200" },
    { id: 4, title: "تدريب مجاني لليوم العالمي للرياضة", image: "/api/placeholder/300/200" }
  ];

  const renderStars = (rating: number) =>
    Array(5)
      .fill(0)
      .map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < rating ? "text-yellow-400" : "text-gray-300"}`}
        />
      ));

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return (
          <>
            {/* Hero Section */}
            <section className="relative overflow-hidden">
              <div className="absolute inset-0">
                <img
                  src="/src/assets/Exposure 1.png"
                  alt="Club courts background"
                  className="w-full h-[500px] md:h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-black/50" />
              </div>
              <div className="relative z-10 flex flex-col items-center justify-center h-[500px] md:h-[600px] text-white text-center px-4">
                <h1 className="text-5xl md:text-7xl font-extrabold mb-3 tracking-tight drop-shadow-lg">مش مجرد نادي</h1>
                <h2 className="text-3xl md:text-5xl font-semibold mb-6 drop-shadow-md">دا أسلوب حياة</h2>
                <p className="text-lg md:text-xl mb-8 text-white/95 font-medium">اكثر من 5000 عضو</p>
                <div className="flex gap-4">
                  <button className="bg-[#ff9900] hover:bg-[#e68900] text-white px-8 md:px-10 py-3.5 md:py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 font-bold text-lg">
                    سجل دلوقتي
                  </button>
                  <button className="bg-white/10 hover:bg-white/20 text-white px-8 md:px-10 py-3.5 md:py-4 rounded-full transition-all duration-300 border-2 border-white/40 backdrop-blur-sm font-bold text-lg hover:border-white/60">
                    اعرف اكتر
                  </button>
                </div>
              </div>
            </section>

            {/* Branches Section */}
            <section className="py-20 bg-gray-50">
              <div className="container mx-auto px-4">
                <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">الفروع</h2>
                <p className="text-center text-gray-600 mb-16 text-lg">اختر الفرع الأقرب ليك</p>
                
                {/* Mobile View - Show one branch with See More button */}
                <div className="md:hidden">
                  <div className="flex flex-col items-center justify-center gap-8">
                    {showAllBranches ? (
                      branches.map((branch) => (
                        <div
                          key={branch.id}
                          className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 p-8 w-full max-w-md hover:-translate-y-2"
                        >
                          <div className="overflow-hidden rounded-2xl mb-6 shadow-md">
                            <img src={branch.image} alt="Club" className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500" />
                          </div>
                          <h3 className="text-3xl font-bold mb-6 text-center text-gray-900">{branch.name}</h3>
                          <div className="flex justify-center gap-6 mb-8">
                            <div className="flex flex-col items-center">
                              <div className="bg-blue-50 p-3 rounded-xl mb-2">
                                <MapPin className="w-6 h-6 text-[#0b2f8f]" />
                              </div>
                              <span className="text-xs text-gray-600">{branch.location}</span>
                            </div>
                            <div className="flex flex-col items-center">
                              <div className="bg-blue-50 p-3 rounded-xl mb-2">
                                <Calendar className="w-6 h-6 text-[#0b2f8f]" />
                              </div>
                              <span className="text-xs text-gray-600">{branch.schedule}</span>
                            </div>
                            <div className="flex flex-col items-center">
                              <div className="bg-blue-50 p-3 rounded-xl mb-2">
                                <Clock className="w-6 h-6 text-[#0b2f8f]" />
                              </div>
                              <span className="text-xs text-gray-600">{branch.schedule}</span>
                            </div>
                            <div className="flex flex-col items-center">
                              <div className="bg-blue-50 p-3 rounded-xl mb-2">
                                <User className="w-6 h-6 text-[#0b2f8f]" />
                              </div>
                              <span className="text-xs text-gray-600">{branch.members}</span>
                            </div>
                          </div>
                          <button
                            className="w-full bg-[#0b2f8f] hover:bg-[#0e1c38] text-white py-4 rounded-full transition-all duration-300 font-bold text-lg shadow-lg hover:shadow-xl"
                            onClick={() => {
                              setSelectedBranch(branch);
                            }}
                          >
                            استكشف النادي
                          </button>
                        </div>
                      ))
                    ) : (
                      <div className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 p-8 w-full max-w-md hover:-translate-y-2">
                        <div className="overflow-hidden rounded-2xl mb-6 shadow-md">
                          <img src={branches[0].image} alt="Club" className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500" />
                        </div>
                        <h3 className="text-3xl font-bold mb-6 text-center text-gray-900">{branches[0].name}</h3>
                        <div className="flex justify-center gap-6 mb-8">
                          <div className="flex flex-col items-center">
                            <div className="bg-blue-50 p-3 rounded-xl mb-2">
                              <MapPin className="w-6 h-6 text-[#0b2f8f]" />
                            </div>
                            <span className="text-xs text-gray-600">{branches[0].location}</span>
                          </div>
                          <div className="flex flex-col items-center">
                            <div className="bg-blue-50 p-3 rounded-xl mb-2">
                              <Calendar className="w-6 h-6 text-[#0b2f8f]" />
                            </div>
                            <span className="text-xs text-gray-600">{branches[0].schedule}</span>
                          </div>
                          <div className="flex flex-col items-center">
                            <div className="bg-blue-50 p-3 rounded-xl mb-2">
                              <Clock className="w-6 h-6 text-[#0b2f8f]" />
                            </div>
                            <span className="text-xs text-gray-600">{branches[0].schedule}</span>
                          </div>
                          <div className="flex flex-col items-center">
                            <div className="bg-blue-50 p-3 rounded-xl mb-2">
                              <User className="w-6 h-6 text-[#0b2f8f]" />
                            </div>
                            <span className="text-xs text-gray-600">{branches[0].members}</span>
                          </div>
                        </div>
                        <button
                          className="w-full bg-[#0b2f8f] hover:bg-[#0e1c38] text-white py-4 rounded-full transition-all duration-300 font-bold text-lg shadow-lg hover:shadow-xl"
                          onClick={() => {
                            setSelectedBranch(branches[0]);
                          }}
                        >
                          استكشف النادي
                        </button>
                      </div>
                    )}
                  </div>
                  <div className="flex justify-center mt-8">
                    <button
                      onClick={() => setShowAllBranches(!showAllBranches)}
                      className="bg-[#ff9900] hover:bg-[#e68900] text-white px-8 py-3 rounded-full transition-all duration-300 font-bold text-lg shadow-lg hover:shadow-xl"
                    >
                      {showAllBranches ? "إخفاء الفروع" : "عرض جميع الفروع"}
                    </button>
                  </div>
                </div>

                {/* Desktop/Tablet View - Show 2 branches carousel */}
                <div className="hidden md:block">
                  <div className="flex items-center justify-center gap-8">
                    {/* Left Arrow Button */}
                    <button
                      onClick={() => setBranchIndex((prev) => (prev + 1) % branches.length)}
                      className="bg-[#0b2f8f] hover:bg-[#0e1c38] text-white p-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-110 flex-shrink-0"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>

                    {/* Branches Carousel - Show 2 branches */}
                    <div className="flex items-center justify-center gap-8">
                      {[0, 1].map((offset) => {
                        const index = (branchIndex + offset) % branches.length;
                        const branch = branches[index];
                        return (
                          <div
                            key={branch.id}
                            className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 p-8 max-w-md hover:-translate-y-2"
                          >
                            <div className="overflow-hidden rounded-2xl mb-6 shadow-md">
                              <img src={branch.image} alt="Club" className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500" />
                            </div>
                            <h3 className="text-3xl font-bold mb-6 text-center text-gray-900">{branch.name}</h3>
                            <div className="flex justify-center gap-6 mb-8">
                              <div className="flex flex-col items-center">
                                <div className="bg-blue-50 p-3 rounded-xl mb-2">
                                  <MapPin className="w-6 h-6 text-[#0b2f8f]" />
                                </div>
                                <span className="text-xs text-gray-600">{branch.location}</span>
                              </div>
                              <div className="flex flex-col items-center">
                                <div className="bg-blue-50 p-3 rounded-xl mb-2">
                                  <Calendar className="w-6 h-6 text-[#0b2f8f]" />
                                </div>
                                <span className="text-xs text-gray-600">{branch.schedule}</span>
                              </div>
                              <div className="flex flex-col items-center">
                                <div className="bg-blue-50 p-3 rounded-xl mb-2">
                                  <Clock className="w-6 h-6 text-[#0b2f8f]" />
                                </div>
                                <span className="text-xs text-gray-600">{branch.schedule}</span>
                              </div>
                              <div className="flex flex-col items-center">
                                <div className="bg-blue-50 p-3 rounded-xl mb-2">
                                  <User className="w-6 h-6 text-[#0b2f8f]" />
                                </div>
                                <span className="text-xs text-gray-600">{branch.members}</span>
                              </div>
                            </div>
                            <button
                              className="w-full bg-[#0b2f8f] hover:bg-[#0e1c38] text-white py-4 rounded-full transition-all duration-300 font-bold text-lg shadow-lg hover:shadow-xl"
                              onClick={() => {
                                setSelectedBranch(branch);
                              }}
                            >
                              استكشف النادي
                            </button>
                          </div>
                        );
                      })}
                    </div>

                    {/* Right Arrow Button */}
                    <button
                      onClick={() => setBranchIndex((prev) => (prev - 1 + branches.length) % branches.length)}
                      className="bg-[#0b2f8f] hover:bg-[#0e1c38] text-white p-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-110 flex-shrink-0"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* أكاديميات الرياضة Section */}
            <section className="py-20 bg-[#0e1c38] relative overflow-hidden direction-rtl text-right">
              <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                  {/* Right Content */}
                  <div className="text-white z-10">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">أكاديميات الرياضة</h2>
                    <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                      يعد نادي وادي ديغلا منظمة للأكاديميات الرياضية، وكل منظمة تتطور مع أحدث المعايير الرياضية والتدريبية. نحن نستهدف إلى توفير المزيد من الفرص والتنافس والتطوير للأعضاء من جميع الأعمار.
                    </p>
                    <button className="border-2 border-[#ff9900] text-[#ff9900] hover:bg-[#ff9900] hover:text-white px-8 py-3 rounded-full transition-all duration-300 font-bold text-lg">
                      اشترك الآن
                    </button>
                  </div>

                  {/* Left Content - Sports Icons Grid */}
                  <div className="flex justify-center">
                    <div className="grid grid-cols-6 gap-6 max-w-md">
                      {[
                        { icon: <img src="/src/assets/football.png" alt="Football" className="w-8 h-8" />, name: 'football' },
                        { icon: <img src="/src/assets/volleyball.png" alt="Volleyball" className="w-8 h-8" />, name: 'volleyball' },
                        { icon: <img src="/src/assets/basketball.png" alt="Basketball" className="w-8 h-8" />, name: 'basketball' },
                        { icon: <img src="/src/assets/squash.png" alt="Squash" className="w-8 h-8" />, name: 'squash' },
                        { icon: <img src="/src/assets/tennis.png" alt="Tennis" className="w-8 h-8" />, name: 'tennis' },
                        { icon: <img src="/src/assets/swimming.svg" alt="Swimming" className="w-8 h-8" />, name: 'swimming' },
                        { icon: <img src="/src/assets/swimming-fins.svg" alt="Swimming" className="w-8 h-8" />, name: 'diving' },
                        { icon: <img src="/src/assets/karate.png" alt="karate" className="w-8 h-8" />, name: 'karate' },
                        { icon: <img src="/src/assets/taekwondo.png" alt="taekwondo" className="w-8 h-8" />, name: 'taekwondo' },
                        { icon: <img src="/src/assets/judo.png" alt="judo" className="w-8 h-8" />, name: 'judo' },
                        { icon: <img src="/src/assets/Aikido.svg" alt="Aikido" className="w-8 h-8" />, name: 'aikido' },
                        { icon: <img src="/src/assets/rhythmic.png" alt="rhythmic" className="w-8 h-8" />, name: 'rhythmic' },
                        { icon: <img src="/src/assets/aritistic gymnastics.png" alt="aritistic gymnastics" className="w-8 h-8" />, name: 'gymnastics' },
                        { icon: <img src="/src/assets/special-1.png" alt="specail-1" className="w-8 h-8" />, name: 'special' },
                        { icon: <img src="/src/assets/chess.png" alt="chess" className="w-8 h-8" />, name: 'chess' },
                        { icon: <img src="/src/assets/roller Skating.png" alt="roller Skating" className="w-8 h-8" />, name: 'skating' },
                        { icon: <img src="/src/assets/ballet.png" alt="ballet" className="w-8 h-8" />, name: 'ballet' },
                        { icon: <img src="/src/assets/speed-Ball.svg" alt="speed-Ball" className="w-8 h-8" />, name: 'speedball' },
                        { icon: <img src="/src/assets/Archery.svg" alt="Archery" className="w-8 h-8" />, name: 'archery' },
                        { icon: <img src="/src/assets/Table-Tennis.svg" alt="table-tennis" className="w-8 h-8" />, name: 'tabletennis' },
                        { icon: <img src="/src/assets/Bowling.svg" alt="Bowling" className="w-8 h-8" />, name: 'bowling' },
                      ].map((sport, i) => (
                        <button
                          key={i}
                          onClick={() => window.location.hash = '#/sportdetailed'}
                          className="w-16 h-16 bg-white/10 hover:bg-[#ff9900]/20 rounded-lg flex items-center justify-center text-3xl transition-all duration-300 hover:scale-110 cursor-pointer border border-white/10 hover:border-[#ff9900]/50"
                          title={sport.name}
                        >
                          {sport.icon}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative background elements */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-[#ff9900]/5 rounded-full blur-3xl -z-0"></div>
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#ff9900]/5 rounded-full blur-3xl -z-0"></div>
            </section>

            {/* Testimonials Section */}
            <section className="py-20 bg-white">
              <div className="container mx-auto px-4">
                <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">آراء عملائنا</h2>
                <p className="text-center text-gray-600 mb-16 text-lg">شوف تجارب الأعضاء معانا</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                  {testimonials.map((testimonial, index) => (
                    <div key={index} className="bg-gray-900 text-white rounded-3xl p-8 hover:scale-105 transition-transform duration-300 shadow-xl">
                      <div className="flex items-center justify-between mb-6">
                        <h3 className="font-bold text-xl">{testimonial.name}</h3>
                        <div className="w-14 h-14 bg-[#ff9900] rounded-full ring-4 ring-white/20"></div>
                      </div>
                      <p className="text-sm text-gray-300 mb-6 leading-relaxed line-clamp-4">{testimonial.text}</p>
                      <div className="flex gap-1">{renderStars(testimonial.rating)}</div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* App Download Section */}
            <section className="pt-10 pb-0 bg-[#0e1c38] relative overflow-visible">
  <div className="container mx-auto px-4 relative z-10">
    <div className="relative flex items-center justify-center py-12 md:py-16">
      {/* Left phone image */}
      <img
        src="/src/assets/Uber rewards.png"
        alt="App Screenshot Left"
        className="hidden md:block absolute left-0 md:-left-8 lg:-left-14 xl:-left-20 w-48 md:w-80 lg:w-102 translate-y-11"
      />

      {/* Right phone image */}
      <img
        src="/src/assets/Gold iphone.png"
        alt="App Screenshot Right"
        className="hidden md:block absolute right-0 md:-right-8 lg:-right-14 xl:-right-20 w-48 md:w-80 lg:w-95 translate-y-12"
      />

      {/* Center content */}
      <div className="text-center text-white max-w-4xl">
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight tracking-wide md:tracking-wider">
          استفيد <span className="text-[#ff9900]">بالنقاط</span> من خلال
        </h2>
        <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6 font-semibold tracking-wide md:tracking-wider">
          تطبيق نادي حلوان
        </h2>
        <p className="text-white/90 mb-10 text-lg md:text-xl lg:text-2xl tracking-wide md:tracking-wider">
          حمل التطبيق دلوقتي واستمتع بمميزات حصرية
        </p>
        <div className="flex flex-col items-center gap-4">
          <img
            src="/src/assets/Layer 12 copy.png"
            alt="Google Play"
            className="h-14 hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-lg"
          />
          <img
            src="/src/assets/Layer 28.png"
            alt="App Store"
            className="h-14 hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-lg"
          />
        </div>
      </div>
    </div>
  </div>
</section>



            {/* News Section */}
            <section className="py-20 bg-gray-50">
              <div className="container mx-auto px-4">
                <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">اخر الاخبار</h2>
                <p className="text-center text-gray-600 mb-16 text-lg">تابع آخر أخبار النادي والفعاليات</p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {newsItems.map((item) => (
                    <div key={item.id} className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group">
                      <div className="overflow-hidden">
                        <img src={item.image} alt={item.title} className="w-full h-52 object-cover group-hover:scale-110 transition-transform duration-500" />
                      </div>
                      <div className="p-6">
                        <h3 className="font-bold text-base text-center leading-relaxed text-gray-800 group-hover:text-[#0b2f8f] transition-colors">{item.title}</h3>
                        <button className="mt-4 text-[#0b2f8f] font-semibold hover:text-[#ff9900] transition-colors text-sm">اقرأ المزيد ←</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        );

      case "events":
        return (
          <div className="container mx-auto px-4 py-20">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">اخر الاحداث</h2>
            <p className="text-center text-gray-600 mb-16 text-lg">الفعاليات والمسابقات القادمة</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array(6)
                .fill(0)
                .map((_, i) => (
                  <div key={i} className="bg-white rounded-3xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className="bg-blue-50 rounded-2xl h-48 mb-6"></div>
                    <h3 className="font-bold text-xl mb-3 text-gray-900">حدث رياضي {i + 1}</h3>
                    <p className="text-gray-600 mb-6">وصف مختصر عن الحدث الرياضي والفعاليات المصاحبة</p>
                    <button className="text-[#0b2f8f] hover:text-[#ff9900] font-bold transition-colors">اعرف المزيد ←</button>
                  </div>
                ))}
            </div>
          </div>
        );

      // case "sports":
      //   return (
      //     <div className="container mx-auto px-4 py-20">
      //       <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">الرياضات</h2>
      //       <p className="text-center text-gray-600 mb-16 text-lg">اختر رياضتك المفضلة</p>
      //       <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
      //         {[
      //           "كرة القدم",
      //           "السباحة",
      //           "كرة السلة",
      //           "التنس",
      //           "الجمباز",
      //           "كرة اليد",
      //           "الكاراتيه",
      //           "الملاكمة"
      //         ].map((sport, i) => (
      //           <div key={i} className="bg-white rounded-3xl shadow-lg p-8 text-center hover:shadow-2xl transition-all duration-300 cursor-pointer hover:-translate-y-2 group">
      //             <div className="bg-blue-50 group-hover:bg-blue-100 rounded-full w-24 h-24 mx-auto mb-6 transition-all duration-300"></div>
      //             <h3 className="font-bold text-lg text-gray-900 group-hover:text-[#0b2f8f] transition-colors">{sport}</h3>
      //           </div>
      //         ))}
      //       </div>
      //     </div>
      //   );

      case "reservations":
        return (
            <ReservationPage />
        //   <div className="container mx-auto px-4 py-20">
        //   <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">الحجوزات</h2>
        //   <p className="text-center text-gray-600 mb-16 text-lg">احجز ملعبك أو نشاطك المفضل</p>
        //   <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-2xl p-10">
        //     <CalendarComponent onDateSelect={handleDateSelect} />
        //     <form className="space-y-8 mt-8">
        //       <div>
        //         <label className="block text-gray-800 font-bold mb-3 text-lg">نوع النشاط</label>
        //         <select className="w-full border-2 border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:border-[#0b2f8f] transition-colors text-lg">
        //           <option>اختر النشاط</option>
        //           <option>كرة القدم</option>
        //           <option>السباحة</option>
        //           <option>التنس</option>
        //         </select>
        //       </div>
        //       <div>
        //         <label className="block text-gray-800 font-bold mb-3 text-lg">التاريخ</label>
        //         <input
        //           type="text"
        //           value={selectedDate || ''}
        //           readOnly
        //           className="w-full border-2 border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:border-[#0b2f8f] transition-colors text-lg"
        //         />
        //       </div>
        //       <div>
        //         <label className="block text-gray-800 font-bold mb-3 text-lg">الوقت</label>
        //         <input type="time" className="w-full border-2 border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:border-[#0b2f8f] transition-colors text-lg" />
        //       </div>
        //       <button className="w-full bg-gradient-to-r from-[#0e1c38] to-[#0b2f8f] hover:from-[#0b2f8f] hover:to-[#0e1c38] text-white py-5 rounded-2xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105">
        //         احجز الآن
        //       </button>
        //     </form>
        //   </div>
        // </div>
        // );
        );
      case "memberships":
        return (
          <div className="container mx-auto px-4 py-20">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">العضويات</h2>
            <p className="text-center text-gray-600 mb-16 text-lg">اختر الباقة المناسبة ليك</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {["Bronze", "Silver", "Gold"].map((plan, i) => (
                <div key={i} className={`bg-white rounded-3xl shadow-xl p-10 transition-all duration-300 hover:-translate-y-2 ${i === 2 ? "border-4 border-[#ff9900] ring-4 ring-[#ff9900]/20 transform md:scale-105" : "hover:shadow-2xl"}`}>
                  <h3 className="text-3xl font-bold text-center mb-6 text-gray-900">{plan}</h3>
                  <div className="text-5xl font-bold text-center text-[#0b2f8f] mb-8">
                    {i === 0 ? "500" : i === 1 ? "1000" : "2000"} ج.م
                    <span className="text-base text-gray-500 block mt-2">شهريا</span>
                  </div>
                  <ul className="space-y-4 mb-10">
                    <li className="flex items-center gap-3">
                      <span className="text-green-500 text-2xl">✓</span>
                      <span className="text-lg">استخدام جميع الأجهزة</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-green-500 text-2xl">✓</span>
                      <span className="text-lg">حصص تدريبية</span>
                    </li>
                    {i > 0 && (
                      <li className="flex items-center gap-3">
                        <span className="text-green-500 text-2xl">✓</span>
                        <span className="text-lg">مدرب شخصي</span>
                      </li>
                    )}
                    {i === 2 && (
                      <li className="flex items-center gap-3">
                        <span className="text-green-500 text-2xl">✓</span>
                        <span className="text-lg">تغذية مخصصة</span>
                      </li>
                    )}
                  </ul>
                  <button
                    className={`w-full py-4 rounded-2xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 ${
                      i === 2 ? "bg-[#ff9900] hover:bg-[#e68900] text-white" : "bg-gradient-to-r from-[#0e1c38] to-[#0b2f8f] hover:from-[#0b2f8f] hover:to-[#0e1c38] text-white"
                    }`}
                  >
                    اشترك الآن
                  </button>
                </div>
              ))}
            </div>

            {/* Why Choose Us Section */}
            <div className="mt-24">
              <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">لماذا تختار نا؟</h2>
              <p className="text-center text-gray-600 mb-16 text-lg max-w-3xl mx-auto">
                نوفر لك مرافق عالمية وتدريب احترافي مع برامج خاصة تجعلك تشعر بالراحة والأمان والحصول على أفضل النتائج
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {[
                  {
                    title: "Clubs all over Egypt",
                    description: "ستجد لك حوالي 50 فرع في جميع أنحاء مصر مع أحدث الأجهزة والمرافق"
                  },
                  {
                    title: "Helwan Family",
                    description: "برنامج خصم حصري للعائلات يوفر لك خصومات وعروض إضافية وأكثر من ذلك"
                  },
                  {
                    title: "SMART Club",
                    description: "تطبيق ذكي يساعدك على تتبع تقدمك وحجز الحصص والتواصل مع المدربين"
                  },
                  {
                    title: "Community of Champions",
                    description: "مجتمع من الأبطال والرياضيين المحترفين يساعدك على تحقيق أهدافك"
                  },
                  {
                    title: "Safe",
                    description: "نوفر لك بيئة آمنة وموثوقة مع أفضل معايير الصحة والسلامة"
                  },
                  {
                    title: "Family-Friendly",
                    description: "نادي عائلي يرحب بالجميع مع برامج خاصة للأطفال والعائلات"
                  }
                ].map((item, index) => (
                  <div
                    key={index}
                    className="relative group"
                  >
                    {/* Parallelogram Card */}
                    <div className="bg-gradient-to-r from-[#0e1c38] to-[#0b2f8f] hover:from-[#0b2f8f] hover:to-[#0e1c38] text-white p-8 transform skew-x-[-20deg] hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 min-h-48 flex flex-col justify-center">
                      <div className="transform skew-x-[20deg]">
                        <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                        <p className="text-sm text-gray-300 leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case "contact us":
        return (
          <ContactUs />
        );
      case "lastNews":
        return (
          <LastNews />
        );
      case "mediaGallery":
        return (
          <MediaGallery />
        );
      case "clubs":
        return (
          <Clubs />
        );
      case "Sports":
        return (
          <SportDetailedPG />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-8">
              {/* Logo */}
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-blue-50 to-white p-3 rounded-2xl shadow-sm">
                  <img src="/src/assets/logo.png" alt="Helwan University" className="w-16 h-16 object-contain" />
                </div>
              </div>

              {/* Desktop Navigation */}
              <nav className="hidden md:flex items-center justify-center flex-1">
                <div className="flex items-center gap-6">
                  <button
                    onClick={() => setActiveTab("home")}
                    className={`font-bold transition-all duration-300 px-5 py-2.5 rounded-xl ${activeTab === "home" ? "text-white bg-gradient-to-r from-[#0e1c38] to-[#0e1c38] shadow-lg" : "text-gray-700 hover:text-[#0b2f8f] hover:bg-gray-100"}`}
                  >
                    الرئيسية
                  </button>
                  <button
                    onClick={() => setActiveTab("clubs")}
                    className={`font-bold transition-all duration-300 px-5 py-2.5 rounded-xl ${activeTab === "clubs" ? "text-white bg-gradient-to-r from-[#0e1c38] to-[#0b2f8f] shadow-lg" : "text-gray-700 hover:text-[#0b2f8f] hover:bg-gray-100"}`}
                  >
                    الأندية
                  </button>
                  <button
                    onClick={() => setActiveTab("Sports")}
                    className={`font-bold transition-all duration-300 px-5 py-2.5 rounded-xl ${activeTab === "Sports" ? "text-white bg-gradient-to-r from-[#0e1c38] to-[#0b2f8f] shadow-lg" : "text-gray-700 hover:text-[#0b2f8f] hover:bg-gray-100"}`}
                  >
                    الرياضات
                  </button>
                  {/* <button
                    onClick={() => setActiveTab("events")}
                    className={`font-bold transition-all duration-300 px-5 py-2.5 rounded-xl ${activeTab === "events" ? "text-white bg-gradient-to-r from-[#0e1c38] to-[#0b2f8f] shadow-lg" : "text-gray-700 hover:text-[#0b2f8f] hover:bg-gray-100"}`}
                  >
                    اخر الاحداث
                  </button> */}
                  {/* <button
                    onClick={() => setActiveTab("sports")}
                    className={`font-bold transition-all duration-300 px-5 py-2.5 rounded-xl ${activeTab === "sports" ? "text-white bg-gradient-to-r from-[#0e1c38] to-[#0b2f8f] shadow-lg" : "text-gray-700 hover:text-[#0b2f8f] hover:bg-gray-100"}`}
                  >
                    الرياضات
                  </button> */}
                  {/* <button
                    onClick={() => setActiveTab("reservations")}
                    className={`font-bold transition-all duration-300 px-5 py-2.5 rounded-xl ${activeTab === "reservations" ? "text-white bg-gradient-to-r from-[#0e1c38] to-[#0b2f8f] shadow-lg" : "text-gray-700 hover:text-[#0b2f8f] hover:bg-gray-100"}`}
                  >
                    الحجوزات
                  </button> */}
                  <button
                    onClick={() => setActiveTab("memberships")}
                    className={`font-bold transition-all duration-300 px-5 py-2.5 rounded-xl ${activeTab === "memberships" ? "text-white bg-gradient-to-r from-[#0e1c38] to-[#0b2f8f] shadow-lg" : "text-gray-700 hover:text-[#0b2f8f] hover:bg-gray-100"}`}
                  >
                    العضويات
                  </button>
                  <button
                    onClick={() => setActiveTab("lastNews")}
                    className={`font-bold transition-all duration-300 px-5 py-2.5 rounded-xl ${activeTab === "lastNews" ? "text-white bg-gradient-to-r from-[#0e1c38] to-[#0b2f8f] shadow-lg" : "text-gray-700 hover:text-[#0b2f8f] hover:bg-gray-100"}`}
                  >
                   اخر الاحداث
                  </button>
                  <button
                    onClick={() => setActiveTab("mediaGallery")}
                    className={`font-bold transition-all duration-300 px-5 py-2.5 rounded-xl ${activeTab === "mediaGallery" ? "text-white bg-gradient-to-r from-[#0e1c38] to-[#0b2f8f] shadow-lg" : "text-gray-700 hover:text-[#0b2f8f] hover:bg-gray-100"}`}
                  >
                   معرض الوسائط
                  </button>
                  <button
                    onClick={() => setActiveTab("contact us")}
                    className={`font-bold transition-all duration-300 px-5 py-2.5 rounded-xl ${activeTab === "contact us" ? "text-white bg-gradient-to-r from-[#0e1c38] to-[#0b2f8f] shadow-lg" : "text-gray-700 hover:text-[#0b2f8f] hover:bg-gray-100"}`}
                  >
                    تواصل معنا
                  </button>
                </div>
              </nav>
            </div>

            <div className="flex items-center gap-4">
              <button className="hidden md:block bg-[#0b2f8f] hover:bg-[#0e1c38] text-white px-8 py-3 rounded-full transition-all duration-300 font-bold shadow-lg hover:shadow-xl hover:scale-105" onClick={() => { window.location.hash = '#/login'; }}>
                سجل دخول
              </button>

              {/* Mobile menu button */}
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 hover:bg-gray-100 rounded-xl transition-colors">
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
            <nav className="container mx-auto px-4 py-4 space-y-2">
              {[
                { key: "home", label: "الرئيسية" },
                { key: "clubs", label: "الأندية" },
                { key: "Sports", label: "الرياضة" },
                // { key: "events", label: "اخر الاحداث" },
                // { key: "sports", label: "الرياضات" },
                // { key: "reservations", label: "الحجوزات" },
                { key: "memberships", label: "العضويات" },
                { key: "contact us", label: "تواصل معنا" },
                { key: "lastNews", label: "اخر الاحداث" },
                { key: "mediaGallery", label: "معرض الوسائط" },
              ].map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => {
                    setActiveTab(key);
                    setMobileMenuOpen(false);
                  }}
                  className={`block w-full text-right py-3 px-5 rounded-xl transition-all duration-300 font-bold ${
                    activeTab === key ? "bg-blue-50 text-[#0b2f8f]" : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {label}
                </button>
              ))}
              <button className="w-full bg-[#0b2f8f] text-white py-3 rounded-xl transition-all duration-300 font-bold shadow-lg" onClick={() => { window.location.hash = '#/login'; setMobileMenuOpen(false); }}>
                سجل دخول
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main>{renderContent()}</main>

      {/* Branch Details Modal */}
      {selectedBranch && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto" onClick={() => setSelectedBranch(null)}>
          <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full my-8" onClick={(e) => e.stopPropagation()}>
            {/* Close Button */}
            <div className="sticky top-0 bg-white border-b border-gray-100 flex justify-between items-center p-6 rounded-t-3xl">
              <h2 className="text-3xl font-bold text-gray-900">{selectedBranch.name}</h2>
              <button
                onClick={() => setSelectedBranch(null)}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                <X className="w-8 h-8" />
              </button>
            </div>

            {/* Modal Content - BranchDetails Component */}
            <div className="max-h-[calc(90vh-120px)] overflow-y-auto">
              <BranchDetails isOpen={true} onClose={() => setSelectedBranch(null)} branchData={selectedBranch} />
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-[#0e1c38] text-white py-16">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex items-center gap-8">
            <img src="/src/assets/Logo helwan white.png" alt="Helwan University" className="w-15 h-15 scale-170 object-contain" />
            <div>
              <h3 className="font-bold text-2xl">نادي حلوان</h3>
              <p className="text-white/80 text-xl">اكتر من مجرد نادي</p>
            </div>
          </div>

          <div className="text-center">
  <h4 className="font-bold text-xl mb-2">تابعنا</h4>
  <div className="flex items-center justify-center gap-4">
    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-0 scale-65 transition-transform duration-300 hover:scale-75 hover:-rotate-12">
      <img src="/src/assets/Facebook.png" alt="Facebook" />
    </a>
    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-0 scale-65 transition-transform duration-300 hover:scale-75 hover:-rotate-12">
      <img src="/src/assets/IG.png" alt="Instagram" />
    </a>
    <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="scale-70 transition-transform duration-300 hover:scale-80 hover:-rotate-12">
      <img src="/src/assets/X.png" alt="X" />
    </a>
  </div>
</div>

          <div className="text-center max-w-md">
            <h4 className="font-bold text-xl mb-2">تواصل معنا</h4>
            <p className="text-white/80">فرع المعادي - شارع الجمهورية، القاهرة</p>
            <p className="text-white/80">201011379817+</p>
            <p className="text-white/80">19019+</p>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 text-center text-white/80">
          © {new Date().getFullYear()} نادي حلوان — جميع الحقوق محفوظة
        </div>

        <div className="mt-8 flex justify-between items-center flex-col md:flex-row gap-4">
          <div className="flex items-center gap-4">
            <a href="https://play.google.com" target="_blank" rel="noopener noreferrer">
              <img src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png" alt="Get it on Google Play" className="w-50" />
            </a>
            <a href="https://www.apple.com/app-store/" target="_blank" rel="noopener noreferrer">
              <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="Download on the App Store" className="w-40" />
            </a>
          </div>
          <p className="text-white/80">تأسس في 1909</p>
        </div>
      </div>
    </footer>
    </div>
  );
};

export default App;
