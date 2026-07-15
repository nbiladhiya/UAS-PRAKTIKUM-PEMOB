import React, { useState } from "react";
import { UserSession } from "../types";
import { Lock, Mail, User, Info, CheckCircle2, ShieldCheck, ShoppingBag } from "lucide-react";

interface LoginFormProps {
  onLoginSuccess: (session: UserSession) => void;
  studentEmail: string;
  studentName: string;
  studentNpm: string;
}

export default function LoginForm({ onLoginSuccess, studentEmail, studentName, studentNpm }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    // Validate Full Name
    if (!fullName.trim()) {
      newErrors.fullName = "Nama lengkap wajib diisi";
    } else if (fullName.trim().length < 3) {
      newErrors.fullName = "Nama lengkap minimal 3 karakter";
    }

    // Validate Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      newErrors.email = "Alamat email wajib diisi";
    } else if (!emailRegex.test(email)) {
      newErrors.email = "Format email tidak valid (contoh: nama@student.uir.ac.id)";
    }

    // Validate Password
    if (!password) {
      newErrors.password = "Password wajib diisi";
    } else if (password.length < 6) {
      newErrors.password = "Password minimal terdiri dari 6 karakter";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    // Simulate API loading state
    setTimeout(() => {
      setIsSubmitting(false);
      onLoginSuccess({
        fullName: fullName.trim(),
        npm: fullName.trim().toLowerCase() === studentName.toLowerCase() ? studentNpm : "233510000",
        email: email.trim().toLowerCase(),
        isLoggedIn: true,
        isCustomUser: fullName.trim() !== studentName,
      });
    }, 1000);
  };

  const handleQuickLogin = (type: "student" | "guest") => {
    if (type === "student") {
      setFullName(studentName);
      setEmail(studentEmail);
      setPassword("nabila123");
    } else {
      setFullName(studentName);
      setEmail(studentEmail);
      setPassword("nabila123");
    }
  };

  return (
    <div id="login-form-container" className="w-full max-w-md mx-auto p-6">
      <div className="bg-white/90 backdrop-blur-md rounded-3xl border border-pink-100 shadow-xl overflow-hidden p-8">
        
        {/* Top Logo / Welcome Area */}
        <div className="text-center mb-8">
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-pink-100 to-rose-200 rounded-2xl flex items-center justify-center shadow-inner mb-4">
            <ShoppingBag className="text-pink-500 w-8 h-8" />
          </div>
          <h2 className="font-display font-extrabold text-2xl text-gray-800 tracking-tight">
            Kampus<span className="text-pink-500">Market</span>
          </h2>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Full Name */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-600 tracking-wide uppercase block">
              Nama Lengkap Mahasiswa
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-pink-300">
                <User size={16} />
              </span>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Masukkan nama lengkap Anda"
                className={`w-full text-sm pl-10 pr-4 py-3 rounded-xl bg-pink-50/40 border transition-all focus:outline-none focus:ring-2 focus:ring-pink-300 ${
                  errors.fullName ? "border-red-300 focus:ring-red-200" : "border-pink-100 focus:border-pink-300"
                }`}
              />
            </div>
            {errors.fullName && (
              <p className="text-[11px] font-medium text-red-500 pl-1">{errors.fullName}</p>
            )}
          </div>

          {/* Email */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-600 tracking-wide uppercase block">
              Email Akademik
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-pink-300">
                <Mail size={16} />
              </span>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@student.uir.ac.id"
                className={`w-full text-sm pl-10 pr-4 py-3 rounded-xl bg-pink-50/40 border transition-all focus:outline-none focus:ring-2 focus:ring-pink-300 ${
                  errors.email ? "border-red-300 focus:ring-red-200" : "border-pink-100 focus:border-pink-300"
                }`}
              />
            </div>
            {errors.email && (
              <p className="text-[11px] font-medium text-red-500 pl-1">{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-gray-600 tracking-wide uppercase block">
                Password Aplikasi
              </label>
              <span className="text-[10px] text-pink-400 font-medium">Min 6 Karakter</span>
            </div>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-pink-300">
                <Lock size={16} />
              </span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className={`w-full text-sm pl-10 pr-4 py-3 rounded-xl bg-pink-50/40 border transition-all focus:outline-none focus:ring-2 focus:ring-pink-300 ${
                  errors.password ? "border-red-300 focus:ring-red-200" : "border-pink-100 focus:border-pink-300"
                }`}
              />
            </div>
            {errors.password && (
              <p className="text-[11px] font-medium text-red-500 pl-1">{errors.password}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-2 py-3.5 px-4 bg-gradient-to-r from-pink-400 to-rose-400 text-white rounded-xl text-sm font-semibold tracking-wide hover:from-pink-500 hover:to-rose-500 active:scale-[0.98] transition-all duration-150 shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Memverifikasi Akun...
              </>
            ) : (
              "Masuk ke KampusMarket"
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="relative my-6 flex items-center justify-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-pink-100/80"></div>
          </div>
          <span className="relative bg-white px-3 text-[10px] uppercase tracking-wider text-gray-400 font-bold">
            Simulasi Cepat (Saran)
          </span>
        </div>

        {/* Quick Fills */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => handleQuickLogin("student")}
            className="px-3 py-2.5 bg-pink-50 text-pink-600 rounded-xl text-xs font-bold border border-pink-100 hover:bg-pink-100 active:scale-95 transition-all flex flex-col items-center justify-center gap-1 text-center"
          >
            <CheckCircle2 size={14} className="text-pink-500" />
            <span>Mahasiswa UAS</span>
            <span className="text-[9px] font-normal opacity-75">Dwi Nabila Dhiya</span>
          </button>
          <button
            type="button"
            onClick={() => handleQuickLogin("guest")}
            className="px-3 py-2.5 bg-gray-50 text-gray-600 rounded-xl text-xs font-bold border border-gray-100 hover:bg-gray-100 active:scale-95 transition-all flex flex-col items-center justify-center gap-1 text-center"
          >
            <User size={14} className="text-gray-400" />
            <span>Guest (Data Saya)</span>
            <span className="text-[9px] font-normal opacity-75">{studentName}</span>
          </button>
        </div>

        {/* Bottom Notice */}
        <div className="mt-6 p-3 rounded-xl bg-pink-50/50 border border-pink-100/40 text-[11px] text-gray-500 flex items-start gap-2">
          <Info size={14} className="text-pink-400 shrink-0 mt-0.5" />
          <p>
            Form ini mensimulasikan sistem routing & autentikasi aman React Native & Expo sebelum mengakses Dashboard KampusMarket.
          </p>
        </div>

      </div>
    </div>
  );
}
