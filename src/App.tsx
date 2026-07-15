import { useState, useEffect } from "react";
import { UserSession, StudentProfile, AcademicNotification, Product, CartItem } from "./types";
import LoginForm from "./components/LoginForm";
import ProductCatalog from "./components/ProductCatalog";
import ProductDetail from "./components/ProductDetail";
import CartWishlist from "./components/CartWishlist";
import ProfileTab from "./components/ProfileTab";
import NotificationCenter from "./components/NotificationCenter";
import { 
  Bell, 
  Smartphone, 
  Laptop, 
  ShoppingBag, 
  Heart, 
  User, 
  Sparkles, 
  ShieldAlert,
  LogOut,
  Moon,
  Sun,
  School,
  GraduationCap,
  ShoppingCart
} from "lucide-react";

// Initial student profile for DWI NABILA DHIYA ULHAQ
const initialStudent: StudentProfile = {
  fullName: "DWI NABILA DHIYA ULHAQ",
  npm: "233510384",
  programOfStudy: "Teknik Informatika",
  faculty: "Teknik",
  university: "Universitas Islam Riau",
  email: "dwinabiladhiyaulhaq@student.uir.ac.id",
  phoneNumber: "081268006211",
  avatarUrl: "https://api.dicebear.com/7.x/adventurer/svg?seed=Nabila&hair=long&hairColor=black",
  gpa: 3.85,
  completedCredits: 84,
  semester: 4,
  academicStatus: "Aktif",
};

// Default academic notifications
const initialNotifications: AcademicNotification[] = [
  {
    id: "notif-1",
    title: "Nilai Praktikum Pemrograman Mobile Dirilis",
    body: "Selamat, DWI NABILA DHIYA ULHAQ! Nilai akhir UAS Praktikum Pemrograman Mobile Anda telah diverifikasi oleh dosen pembimbing dengan Predikat: A+ (Sangat Memuaskan).",
    category: "akademik",
    timestamp: "2026-07-14 18:00",
    read: false,
    priority: "tinggi",
  },
  {
    id: "notif-2",
    title: "Pengumpulan Jawaban Take-Home UAS Praktikum",
    body: "Pengumpulan lembar jawaban berupa Link Repository GitHub dan Link Video Demo YouTube / GDrive paling lambat tanggal 09 Juli 2026 pukul 23:59 WIB.",
    category: "ujian",
    timestamp: "2026-07-08 09:00",
    read: true,
    priority: "tinggi",
  },
  {
    id: "notif-3",
    title: "Workshop Expo Developer Kampus UIR",
    body: "Teknik Informatika UIR menyelenggarakan pameran startup internal mahasiswa. Mahasiswa aktif diharapkan berpartisipasi memperkenalkan karya aplikasi mobile.",
    category: "pengumuman",
    timestamp: "2026-07-13 14:20",
    read: false,
    priority: "sedang",
  },
  {
    id: "notif-4",
    title: "Sistem Pemeliharaan Portal Mahasiswa",
    body: "Portal Akademik UIR akan melakukan pemeliharaan server berkala pada hari Sabtu pukul 22:00 - 23:59 WIB. Akses dialihkan sementara.",
    category: "sistem",
    timestamp: "2026-07-10 11:15",
    read: true,
    priority: "rendah",
  },
];

export default function App() {
  // Authentication & Session
  const [session, setSession] = useState<UserSession>({
    fullName: "",
    npm: "",
    email: "",
    isLoggedIn: false,
  });

  // Navigation State
  const [activeTab, setActiveTab] = useState<"home" | "cart" | "notifications" | "profile">("home");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Lists & State Management
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [notifications, setNotifications] = useState<AcademicNotification[]>(initialNotifications);
  const [student, setStudent] = useState<StudentProfile>(initialStudent);

  // Layout UI Toggles
  const [isMobileSimulator, setIsMobileSimulator] = useState<boolean>(true);
  const [activeToast, setActiveToast] = useState<{ title: string; body: string } | null>(null);

  // Trigger simulated real-time academic notifications
  const handleSimulateNotification = (category: "akademik" | "ujian" | "pengumuman" | "sistem") => {
    let title = "";
    let body = "";
    let priority: "rendah" | "sedang" | "tinggi" = "sedang";

    const nowStr = new Date().toISOString().replace("T", " ").substring(0, 16);

    switch (category) {
      case "akademik":
        title = "Pendaftaran KKN Angkatan Baru Dibuka";
        body = "Pendaftaran Kuliah Kerja Nyata (KKN) Universitas Islam Riau Semester Ganjil resmi dibuka untuk mahasiswa Fakultas Teknik.";
        priority = "tinggi";
        break;
      case "ujian":
        title = "Jadwal Sidang Komprehensif Teknik Informatika";
        body = "Jadwal sidang ujian proposal dan skripsi program studi Teknik Informatika gelombang ke-3 telah diterbitkan. Silakan cek mading fakultas.";
        priority = "tinggi";
        break;
      case "pengumuman":
        title = "Prestasi Mahasiswa: Juara Mobile Apps Hackathon";
        body = "Selamat kepada tim delegasi Teknik Informatika UIR yang meraih juara 1 dalam kompetisi regional pengembangan aplikasi mobile!";
        priority = "sedang";
        break;
      case "sistem":
      default:
        title = "Pesan Nego Baru Masuk di KampusMarket";
        body = "Ada mahasiswa yang tertarik menawar barang bekas Anda. Silakan hubungi pembeli segera untuk lokasi COD.";
        priority = "rendah";
        break;
    }

    const newNotif: AcademicNotification = {
      id: `notif-${Date.now()}`,
      title,
      body,
      category,
      timestamp: nowStr,
      read: false,
      priority,
    };

    setNotifications((prev) => [newNotif, ...prev]);
    
    // Slide in temporary visual notification toast
    setActiveToast({ title, body });
    setTimeout(() => {
      setActiveToast(null);
    }, 4500);
  };

  // Cart operations
  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    
    // Optional feedback toast
    setActiveToast({
      title: "Berhasil Ditambahkan",
      body: `"${product.title}" berhasil dimasukkan ke dalam keranjang belanja.`
    });
    setTimeout(() => setActiveToast(null), 3000);
  };

  const handleUpdateCartQuantity = (id: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === id) {
            const nextQty = item.quantity + delta;
            return { ...item, quantity: nextQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveFromCart = (id: number) => {
    setCart((prev) => prev.filter((item) => item.product.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Wishlist operations
  const handleAddToWishlist = (product: Product) => {
    setWishlist((prev) => {
      if (prev.some((item) => item.id === product.id)) return prev; // already exists
      return [...prev, product];
    });

    setActiveToast({
      title: "Wishlist Diperbarui",
      body: `"${product.title}" disimpan ke dalam daftar wishlist.`
    });
    setTimeout(() => setActiveToast(null), 3000);
  };

  const handleRemoveFromWishlist = (id: number) => {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
  };

  const handleMoveWishlistToCart = (product: Product) => {
    handleAddToCart(product);
    handleRemoveFromWishlist(product.id);
  };

  // Notification Operations
  const handleMarkNotifAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleMarkAllNotifsAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleClearAllNotifications = () => {
    setNotifications([]);
  };

  // Logout Handler
  const handleLogout = () => {
    setSession({
      fullName: "",
      npm: "",
      email: "",
      isLoggedIn: false,
    });
    setActiveTab("home");
    setSelectedProduct(null);
  };

  // Count Unread Badges
  const unreadNotifCount = notifications.filter((n) => !n.read).length;
  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  // App Main Core Render Layout
  const renderTabContent = () => {
    if (selectedProduct) {
      return (
        <ProductDetail
          product={selectedProduct}
          onBack={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
          onAddToWishlist={handleAddToWishlist}
        />
      );
    }

    switch (activeTab) {
      case "home":
        return (
          <ProductCatalog
            onSelectProduct={(p) => setSelectedProduct(p)}
            onAddToCart={handleAddToCart}
            onAddToWishlist={handleAddToWishlist}
          />
        );
      case "cart":
        return (
          <CartWishlist
            cart={cart}
            wishlist={wishlist}
            onUpdateQuantity={handleUpdateCartQuantity}
            onRemoveFromCart={handleRemoveFromCart}
            onRemoveFromWishlist={handleRemoveFromWishlist}
            onMoveToCart={handleMoveWishlistToCart}
            onClearCart={handleClearCart}
            studentName={student.fullName}
          />
        );
      case "notifications":
        return (
          <NotificationCenter
            notifications={notifications}
            onMarkAsRead={handleMarkNotifAsRead}
            onMarkAllAsRead={handleMarkAllNotifsAsRead}
            onClearNotifications={handleClearAllNotifications}
            onSimulateNotification={handleSimulateNotification}
          />
        );
      case "profile":
        return (
          <ProfileTab
            student={student}
            onUpdateStudent={(updated) => setStudent(updated)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF8FA] flex flex-col font-sans text-gray-800">
      
      {/* 1. HEADER BRAND BAR (Global Web Page Header) */}
      <header className="bg-white/80 backdrop-blur-md border-b border-pink-100/60 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-pink-100 rounded-xl flex items-center justify-center border border-pink-200">
              <School className="text-pink-500" size={18} />
            </div>
            <div>
              <h1 className="font-display font-extrabold text-sm tracking-tight text-gray-800 flex items-center gap-1.5">
                Portal Akademik & Marketplace
              </h1>
              <p className="text-[10px] text-gray-400 font-medium tracking-tight">
                Universitas Islam Riau • Fakultas Teknik
              </p>
            </div>
          </div>

          {/* Mode Switcher and Session Info */}
          <div className="flex items-center gap-3">
            {/* Device Frame Simulator Switcher Toggle */}
            <button
              onClick={() => setIsMobileSimulator(!isMobileSimulator)}
              className="px-3 py-1.5 bg-pink-50 hover:bg-pink-100 text-pink-600 rounded-xl text-[11px] font-bold border border-pink-100/60 flex items-center gap-1.5 transition-all active:scale-95"
              title="Ganti Tampilan Layar"
            >
              {isMobileSimulator ? (
                <>
                  <Laptop size={13} /> View Full-Screen
                </>
              ) : (
                <>
                  <Smartphone size={13} /> View Phone Simulator
                </>
              )}
            </button>

            {/* Logout if Logged In */}
            {session.isLoggedIn && (
              <button
                onClick={handleLogout}
                className="px-2.5 py-1.5 bg-gray-50 hover:bg-red-50 text-gray-400 hover:text-red-500 border border-gray-200/60 rounded-xl text-[11px] font-bold flex items-center gap-1 transition-all"
                title="Keluar"
              >
                <LogOut size={13} /> Keluar
              </button>
            )}
          </div>
        </div>
      </header>

      {/* 2. SUB-BAR INFO: EXAM PROFILE HEADER */}
      <div className="bg-gradient-to-r from-pink-100/50 via-white to-rose-100/50 border-b border-pink-100/30 px-4 py-2.5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2.5 text-xs">
          <div className="flex items-center gap-2 flex-wrap justify-center text-center md:text-left">
            <span className="bg-pink-500 text-white font-extrabold text-[9px] px-2 py-0.5 rounded-full uppercase tracking-wider">
              UAS Praktikum
            </span>
            <span className="font-bold text-gray-700">DWI NABILA DHIYA ULHAQ</span>
            <span className="text-gray-300">|</span>
            <span className="font-mono text-pink-700 font-bold">NPM 233510384</span>
            <span className="text-gray-300">|</span>
            <span className="font-semibold text-gray-500">Teknik Informatika UIR</span>
          </div>
          <div className="text-[10px] text-pink-600 font-bold tracking-tight">
            Sifat Ujian: Take Home Project (React Native & Expo App Simulator)
          </div>
        </div>
      </div>

      {/* 3. MAIN INTERACTIVE CORE CONTENT */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 flex flex-col items-center justify-center my-auto">
        
        {/* SIMULATOR FRAME OR STANDALONE VIEW */}
        <div className="w-full flex justify-center">
          
          {isMobileSimulator ? (
            /* --- IPHONE DEVICE WRAPPER FRAME (Nuansa soft pink elegant) --- */
            <div className="relative mx-auto border-[10px] border-pink-900/10 rounded-[45px] shadow-2xl w-full max-w-[420px] bg-pink-50/10 overflow-hidden my-6">
              {/* Speaker & camera notch mock */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-6 bg-pink-900/10 rounded-b-2xl z-50 flex items-center justify-center">
                <div className="w-12 h-1 bg-white/20 rounded-full mb-1" />
                <div className="w-2.5 h-2.5 bg-white/20 rounded-full ml-2 mb-1" />
              </div>

              {/* Home Indicator Bottom mock */}
              <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-28 h-1 bg-pink-950/20 rounded-full z-50 pointer-events-none" />

              {/* Simulator Internal Screen */}
              <div className="bg-white min-h-[720px] max-h-[820px] overflow-y-auto pt-7 pb-8 flex flex-col justify-between scrollbar-none">
                
                {/* 3a. NOT LOGGED IN: SHOW LOGIN SCREEN */}
                {!session.isLoggedIn ? (
                  <div className="flex-1 flex items-center justify-center p-2">
                    <LoginForm 
                      onLoginSuccess={(s) => setSession(s)}
                      studentEmail={student.email}
                      studentName={student.fullName}
                      studentNpm={student.npm}
                    />
                  </div>
                ) : (
                  /* 3b. LOGGED IN: ACTIVE SIMULATOR CONTENT */
                  <div className="flex-1 flex flex-col justify-between">
                    
                    {/* Header in-device */}
                    <div className="px-5 pt-3 pb-2.5 border-b border-pink-100/40 bg-pink-50/10 flex justify-between items-center shrink-0">
                      <div>
                        <span className="text-[9px] uppercase tracking-wider text-pink-400 font-bold">KampusMarket</span>
                        <h2 className="font-display font-black text-sm text-gray-800 leading-none">
                          {activeTab === "home" && "Katalog Produk"}
                          {activeTab === "cart" && "Keranjang Belanja"}
                          {activeTab === "notifications" && "Pusat Notifikasi"}
                          {activeTab === "profile" && "Profil KTM"}
                        </h2>
                      </div>
                      <div className="text-[10px] bg-pink-100/60 px-2 py-0.5 rounded-full text-pink-700 font-bold font-mono">
                        UIR Active
                      </div>
                    </div>

                    {/* Dynamic View container */}
                    <div className="flex-1 p-4 overflow-y-auto scrollbar-none">
                      {renderTabContent()}
                    </div>

                    {/* Bottom Navigation inside Phone Frame */}
                    <nav className="border-t border-pink-100/60 bg-white/95 py-2.5 px-4 flex justify-around items-center sticky bottom-0 z-30 shrink-0 shadow-[0_-2px_10px_rgba(244,180,196,0.1)]">
                      {/* Catalog Home Tab */}
                      <button
                        onClick={() => {
                          setActiveTab("home");
                          setSelectedProduct(null);
                        }}
                        className={`flex flex-col items-center gap-1 relative ${
                          activeTab === "home" ? "text-pink-500 scale-105" : "text-gray-400 hover:text-gray-600"
                        } transition-all`}
                      >
                        <ShoppingBag size={18} />
                        <span className="text-[10px] font-bold">Katalog</span>
                      </button>

                      {/* Cart Tab with Badge */}
                      <button
                        onClick={() => {
                          setActiveTab("cart");
                          setSelectedProduct(null);
                        }}
                        className={`flex flex-col items-center gap-1 relative ${
                          activeTab === "cart" ? "text-pink-500 scale-105" : "text-gray-400 hover:text-gray-600"
                        } transition-all`}
                      >
                        <div className="relative">
                          <ShoppingCart size={18} />
                          {totalCartItems > 0 && (
                            <span className="absolute -top-1.5 -right-2 bg-pink-500 text-white font-mono text-[8px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center animate-pulse">
                              {totalCartItems}
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] font-bold">Keranjang</span>
                      </button>

                      {/* Notifications Tab with Badge */}
                      <button
                        onClick={() => {
                          setActiveTab("notifications");
                          setSelectedProduct(null);
                        }}
                        className={`flex flex-col items-center gap-1 relative ${
                          activeTab === "notifications" ? "text-pink-500 scale-105" : "text-gray-400 hover:text-gray-600"
                        } transition-all`}
                      >
                        <div className="relative">
                          <Bell size={18} />
                          {unreadNotifCount > 0 && (
                            <span className="absolute -top-1.5 -right-2 bg-pink-500 text-white font-mono text-[8px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center">
                              {unreadNotifCount}
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] font-bold">Notifikasi</span>
                      </button>

                      {/* Profile Tab */}
                      <button
                        onClick={() => {
                          setActiveTab("profile");
                          setSelectedProduct(null);
                        }}
                        className={`flex flex-col items-center gap-1 relative ${
                          activeTab === "profile" ? "text-pink-500 scale-105" : "text-gray-400 hover:text-gray-600"
                        } transition-all`}
                      >
                        <User size={18} />
                        <span className="text-[10px] font-bold">Profil</span>
                      </button>
                    </nav>

                  </div>
                )}

              </div>
            </div>
          ) : (
            /* --- FULL SCREEN WEB VIEW RESPONSIVE LAYOUT (Traditional dashboard feel) --- */
            <div className="w-full max-w-5xl bg-white rounded-3xl border border-pink-100 shadow-xl overflow-hidden min-h-[680px] flex flex-col justify-between my-6 animate-fade-in">
              {!session.isLoggedIn ? (
                <div className="flex-1 flex items-center justify-center p-8 bg-gradient-to-tr from-pink-50/20 via-white to-rose-50/10">
                  <LoginForm 
                    onLoginSuccess={(s) => setSession(s)}
                    studentEmail={student.email}
                    studentName={student.fullName}
                    studentNpm={student.npm}
                  />
                </div>
              ) : (
                <div className="flex-1 flex flex-col justify-between">
                  {/* Web Layout Header */}
                  <div className="px-6 py-4 border-b border-pink-100 bg-pink-50/10 flex justify-between items-center">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-pink-500 font-bold">UAS KampusMarket Web Console</span>
                      <h2 className="font-display font-black text-xl text-gray-800">
                        {activeTab === "home" && "Katalog Barang Bekas Mahasiswa UIR"}
                        {activeTab === "cart" && "Keranjang Pemesanan & Simpanan"}
                        {activeTab === "notifications" && "Pusat Pengumuman & Notifikasi Akademik"}
                        {activeTab === "profile" && "Manajemen Profil Mahasiswa"}
                      </h2>
                    </div>
                    <div className="flex gap-2">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-600 border border-emerald-100">
                        Mahasiswa: {session.fullName}
                      </span>
                      <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-pink-50 text-pink-600 border border-pink-100">
                        NPM: {session.npm}
                      </span>
                    </div>
                  </div>

                  {/* Web Main Body with two column setup (Catalog and quick info) */}
                  <div className="flex-1 p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Content Area Column (takes 2 cols on desktop) */}
                    <div className="md:col-span-2 overflow-y-auto max-h-[600px] pr-2 scrollbar-none">
                      {renderTabContent()}
                    </div>

                    {/* Quick Stats sidebar (takes 1 col) */}
                    <div className="space-y-6">
                      {/* KTM Mini Card */}
                      <div className="bg-pink-50/20 rounded-3xl border border-pink-100/60 p-4 space-y-3">
                        <h4 className="text-xs font-bold text-pink-700 uppercase tracking-wide text-center">ID KTM Ringkas</h4>
                        <div className="bg-white p-3 rounded-2xl border border-pink-100 flex items-center gap-3">
                          <img src={student.avatarUrl} alt="avatar" className="w-10 h-10 rounded-xl bg-pink-50 border border-pink-200" referrerPolicy="no-referrer" />
                          <div className="min-w-0 flex-1">
                            <h5 className="text-xs font-extrabold text-gray-800 truncate">{student.fullName}</h5>
                            <p className="font-mono text-[10px] text-pink-600 font-bold">{student.npm}</p>
                            <p className="text-[9px] text-gray-400 font-medium truncate">{student.programOfStudy}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => setActiveTab("profile")}
                          className="w-full py-2 bg-pink-100 hover:bg-pink-200 text-pink-700 rounded-xl text-[10px] font-bold tracking-wide transition-all"
                        >
                          Lihat KTM Lengkap
                        </button>
                      </div>

                      {/* Notification Quick list (real-time dynamic summary) */}
                      <div className="bg-white rounded-3xl border border-pink-100 p-4 space-y-3">
                        <div className="flex justify-between items-center border-b border-pink-50 pb-2">
                          <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wide">Pemberitahuan Baru</h4>
                          {unreadNotifCount > 0 && (
                            <span className="bg-pink-500 text-white font-bold font-mono text-[9px] px-1.5 py-0.2 rounded-full">
                              {unreadNotifCount}
                            </span>
                          )}
                        </div>
                        <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                          {notifications.slice(0, 3).map((n) => (
                            <div 
                              key={n.id} 
                              onClick={() => {
                                setActiveTab("notifications");
                                handleMarkNotifAsRead(n.id);
                              }}
                              className={`p-2.5 rounded-xl text-[10px] border cursor-pointer transition-all ${
                                n.read ? "bg-white border-gray-100 text-gray-500" : "bg-pink-50/10 border-pink-100 text-gray-800"
                              }`}
                            >
                              <div className="flex justify-between font-bold">
                                <span className="truncate pr-1">{n.title}</span>
                                {!n.read && <span className="w-1.5 h-1.5 rounded-full bg-pink-500 shrink-0"></span>}
                              </div>
                              <p className="line-clamp-2 text-gray-500 text-[9px] mt-0.5">{n.body}</p>
                            </div>
                          ))}
                        </div>
                        <button
                          onClick={() => setActiveTab("notifications")}
                          className="w-full py-2 bg-gray-50 hover:bg-gray-100 text-gray-500 hover:text-gray-700 rounded-xl text-[10px] font-bold transition-all border border-gray-200/50"
                        >
                          Buka Semua Notifikasi
                        </button>
                      </div>

                      {/* Quick simulator stats */}
                      <div className="bg-gradient-to-r from-pink-500 to-rose-400 text-white rounded-3xl p-5 space-y-2.5 shadow-md">
                        <h4 className="text-xs font-extrabold tracking-wide uppercase">Pemberitahu Sistem</h4>
                        <p className="text-[10px] leading-relaxed opacity-90 font-medium">
                          Gunakan menu **View Phone Simulator** di bagian kanan atas untuk mensimulasikan visual aslinya yang didesain khusus seukuran handphone (Expo/React Native layout).
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Web Layout Navigation Bar */}
                  <div className="border-t border-pink-100/60 bg-white py-3.5 px-6 flex justify-around items-center sticky bottom-0 z-30">
                    <button
                      onClick={() => { setActiveTab("home"); setSelectedProduct(null); }}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                        activeTab === "home" ? "bg-pink-50 text-pink-600 border border-pink-100" : "text-gray-500 hover:text-pink-500"
                      }`}
                    >
                      <ShoppingBag size={14} /> Katalog KampusMarket
                    </button>
                    
                    <button
                      onClick={() => { setActiveTab("cart"); setSelectedProduct(null); }}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 relative ${
                        activeTab === "cart" ? "bg-pink-50 text-pink-600 border border-pink-100" : "text-gray-500 hover:text-pink-500"
                      }`}
                    >
                      <ShoppingCart size={14} /> Keranjang Belanja
                      {totalCartItems > 0 && (
                        <span className="bg-pink-500 text-white font-mono text-[9px] font-bold px-1.5 py-0.2 rounded-full">
                          {totalCartItems}
                        </span>
                      )}
                    </button>

                    <button
                      onClick={() => { setActiveTab("notifications"); setSelectedProduct(null); }}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 relative ${
                        activeTab === "notifications" ? "bg-pink-50 text-pink-600 border border-pink-100" : "text-gray-500 hover:text-pink-500"
                      }`}
                    >
                      <Bell size={14} /> Notifikasi Akademik
                      {unreadNotifCount > 0 && (
                        <span className="bg-pink-500 text-white font-mono text-[9px] font-bold px-1.5 py-0.2 rounded-full">
                          {unreadNotifCount}
                        </span>
                      )}
                    </button>

                    <button
                      onClick={() => { setActiveTab("profile"); setSelectedProduct(null); }}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                        activeTab === "profile" ? "bg-pink-50 text-pink-600 border border-pink-100" : "text-gray-500 hover:text-pink-500"
                      }`}
                    >
                      <User size={14} /> Data KTM & Akademik
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>

      </main>

      {/* 4. FLOATING TOAST POPUP (Real-time events slide-in) */}
      {activeToast && (
        <div className="fixed bottom-6 right-6 z-50 max-w-sm w-full bg-white rounded-2xl border-l-4 border-pink-500 border-t border-r border-b border-pink-100 shadow-2xl p-4 animate-slide-in flex items-start gap-3">
          <div className="p-2 rounded-xl bg-pink-50 text-pink-500 shrink-0">
            <Bell size={16} className="animate-bounce" />
          </div>
          <div className="flex-1 min-w-0">
            <h5 className="text-xs font-extrabold text-gray-800 tracking-tight">{activeToast.title}</h5>
            <p className="text-[10px] text-gray-500 mt-0.5 leading-snug font-medium">{activeToast.body}</p>
            <span className="text-[8px] text-pink-400 font-bold block mt-1">Real-time Alert • Baru saja</span>
          </div>
        </div>
      )}

      {/* Footer credits */}
      <footer className="text-center py-6 text-[10px] text-gray-400 font-medium">
        <p>© 2026 Universitas Islam Riau • Fakultas Teknik • Teknik Informatika</p>
        <p className="mt-1 font-mono text-[9px]">UAS Praktikum Pemrograman Mobile - DWI NABILA DHIYA ULHAQ (233510384)</p>
      </footer>

    </div>
  );
}
