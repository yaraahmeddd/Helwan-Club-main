import React, { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, AlertCircle } from 'lucide-react';

const Login: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({ email: '', password: '' });
  const [touched, setTouched] = useState({ email: false, password: false });

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleChange = (field: 'email' | 'password', value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    if (touched[field]) {
      if (field === 'email') {
        setErrors(prev => ({
          ...prev,
          email: value && !validateEmail(value) ? 'البريد الإلكتروني غير صحيح' : ''
        }));
      } else if (field === 'password') {
        setErrors(prev => ({
          ...prev,
          password: value.length < 6 ? 'كلمة المرور يجب أن تكون 6 أحرف على الأقل' : ''
        }));
      }
    }
  };

  const handleBlur = (field: 'email' | 'password') => {
    setTouched(prev => ({ ...prev, [field]: true }));
    
    if (field === 'email') {
      setErrors(prev => ({
        ...prev,
        email: formData.email && !validateEmail(formData.email) ? 'البريد الإلكتروني غير صحيح' : ''
      }));
    } else if (field === 'password') {
      setErrors(prev => ({
        ...prev,
        password: formData.password && formData.password.length < 6 ? 'كلمة المرور يجب أن تكون 6 أحرف على الأقل' : ''
      }));
    }
  };

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault();
    
    const emailError = !formData.email ? 'البريد الإلكتروني مطلوب' : !validateEmail(formData.email) ? 'البريد الإلكتروني غير صحيح' : '';
    const passwordError = !formData.password ? 'كلمة المرور مطلوبة' : formData.password.length < 6 ? 'كلمة المرور يجب أن تكون 6 أحرف على الأقل' : '';
    
    setErrors({ email: emailError, password: passwordError });
    setTouched({ email: true, password: true });
    
    if (emailError || passwordError) return;
    
    setIsLoading(true);
    setTimeout(() => {
      console.log('Login:', formData);
      setIsLoading(false);
      alert('تم تسجيل الدخول بنجاح!');
    }, 1500);
  };

  const handleGoogleSignIn = () => {
    console.log('Google Sign In clicked');
    alert('سيتم تفعيل تسجيل الدخول بجوجل قريباً');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit(e as any);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2" dir="rtl">
      <div className="hidden md:block relative">
        <img 
          src="/src/assets/ac-Club-06.jpg" 
          alt="Swimming lanes" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        <span className="absolute bottom-3 left-3 text-white/80 text-xs">
          Photo by Alexandr Popadin
        </span>
      </div>

      <div className="flex items-center justify-center p-6 md:p-12 bg-white">
        <div className="w-full max-w-lg md:max-w-xl">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
            مرحباً بك من جديد
          </h1>
          <p className="text-gray-600 mb-10 text-sm md:text-base">
            سجل دخولك للمتابعة
          </p>

          <div onKeyPress={handleKeyPress}>
            <div className="mb-5">
              <label htmlFor="email" className="block text-base md:text-lg text-gray-700 mb-2 font-medium">
                البريد الإلكتروني
              </label>
              <div className="relative">
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  onBlur={() => handleBlur('email')}
                  placeholder="example@email.com"
                  autoFocus
                  className={`w-full border ${errors.email && touched.email ? 'border-red-500' : 'border-gray-200'} rounded-2xl px-5 py-4 md:py-5 pr-12 text-base md:text-lg focus:outline-none focus:ring-2 ${errors.email && touched.email ? 'focus:ring-red-500' : 'focus:ring-[#0b2f8f]'} focus:border-transparent transition-all`}
                />
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              </div>
              {errors.email && touched.email && (
                <div className="flex items-center gap-1 mt-2 text-red-500 text-sm">
                  <AlertCircle className="w-4 h-4" />
                  <span>{errors.email}</span>
                </div>
              )}
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="block text-base md:text-lg text-gray-700 mb-2 font-medium">
                كلمة المرور
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => handleChange('password', e.target.value)}
                  onBlur={() => handleBlur('password')}
                  placeholder="••••••••"
                  className={`w-full border ${errors.password && touched.password ? 'border-red-500' : 'border-gray-200'} rounded-2xl px-5 py-4 md:py-5 pr-12 pl-12 text-base md:text-lg focus:outline-none focus:ring-2 ${errors.password && touched.password ? 'focus:ring-red-500' : 'focus:ring-[#0b2f8f]'} focus:border-transparent transition-all`}
                />
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                  aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.password && touched.password && (
                <div className="flex items-center gap-1 mt-2 text-red-500 text-sm">
                  <AlertCircle className="w-4 h-4" />
                  <span>{errors.password}</span>
                </div>
              )}
            </div>

            <div className="text-left mb-8">
              <a 
                className="text-sm md:text-base text-[#0b2f8f] hover:underline transition-all" 
                href="#/forgot"
              >
                نسيت كلمة المرور؟
              </a>
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={isLoading}
              className="w-full bg-[#22c55e] hover:bg-[#16a34a] disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-4 md:py-5 rounded-2xl font-bold text-lg mb-4 transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  جاري التحميل...
                </span>
              ) : (
                'تسجيل الدخول'
              )}
            </button>
          </div>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500">أو</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleGoogleSignIn}
            className="w-full bg-white hover:bg-gray-50 border-2 border-gray-300 text-gray-700 py-4 md:py-5 rounded-2xl font-semibold text-lg mb-6 transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3 shadow-sm hover:shadow-md"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            تسجيل الدخول باستخدام جوجل
          </button>

          <p className="text-center text-sm md:text-base text-gray-600">
            ما عندكش حساب؟{' '}
            <a href="#/register" className="text-[#0b2f8f] font-semibold hover:underline transition-all">
              سجل الآن
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;