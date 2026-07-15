import { AcademicNotification } from "../types";
import { Bell, BellRing, Sparkles, Check, Trash2, Calendar, BookOpen, AlertTriangle, MessageCirclePlus, RefreshCw } from "lucide-react";

interface NotificationCenterProps {
  notifications: AcademicNotification[];
  onMarkAsRead: (id: string) => void;
  onMarkAllAsRead: () => void;
  onClearNotifications: () => void;
  onSimulateNotification: (category: "akademik" | "ujian" | "pengumuman" | "sistem") => void;
}

export default function NotificationCenter({
  notifications,
  onMarkAsRead,
  onMarkAllAsRead,
  onClearNotifications,
  onSimulateNotification,
}: NotificationCenterProps) {
  const unreadCount = notifications.filter((n) => !n.read).length;

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "akademik":
        return <BookOpen size={16} className="text-blue-500" />;
      case "ujian":
        return <AlertTriangle size={16} className="text-rose-500" />;
      case "pengumuman":
        return <Calendar size={16} className="text-pink-500" />;
      case "sistem":
      default:
        return <Bell size={16} className="text-purple-500" />;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "tinggi":
        return (
          <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-rose-50 text-rose-600 border border-rose-100 animate-pulse">
            PENTING
          </span>
        );
      case "sedang":
        return (
          <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-50 text-amber-600 border border-amber-100">
            INFO
          </span>
        );
      case "rendah":
      default:
        return (
          <span className="px-1.5 py-0.5 rounded text-[9px] font-medium bg-gray-50 text-gray-500 border border-gray-100">
            Rutin
          </span>
        );
    }
  };

  return (
    <div id="notification-center-panel" className="space-y-6">
      {/* Simulation Controls Card */}
      <div className="bg-gradient-to-r from-pink-50 to-rose-50 border border-pink-100/60 p-5 rounded-2xl shadow-sm">
        <h4 className="text-xs font-bold text-pink-700 tracking-wider uppercase mb-3 flex items-center gap-1.5 font-display">
          <Sparkles size={14} className="text-pink-500" />
          Simulator Real-time Push Notification (UAS)
        </h4>
        <p className="text-[11px] text-gray-600 mb-4 font-medium">
          Simulasikan notifikasi akademik masuk secara langsung. Ketuk tombol di bawah untuk mentrigger event real-time:
        </p>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => onSimulateNotification("akademik")}
            className="px-3 py-2 text-[10px] font-bold bg-white text-gray-700 rounded-lg border border-pink-100 hover:border-pink-300 hover:bg-pink-50/20 active:scale-95 transition-all text-left flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0"></span>
            Nilai Praktikum Keluar
          </button>
          <button
            onClick={() => onSimulateNotification("ujian")}
            className="px-3 py-2 text-[10px] font-bold bg-white text-gray-700 rounded-lg border border-pink-100 hover:border-pink-300 hover:bg-pink-50/20 active:scale-95 transition-all text-left flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0"></span>
            Ujian Akhir (UAS)
          </button>
          <button
            onClick={() => onSimulateNotification("pengumuman")}
            className="px-3 py-2 text-[10px] font-bold bg-white text-gray-700 rounded-lg border border-pink-100 hover:border-pink-300 hover:bg-pink-50/20 active:scale-95 transition-all text-left flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-pink-500 shrink-0"></span>
            Info Beasiswa / Seminar
          </button>
          <button
            onClick={() => onSimulateNotification("sistem")}
            className="px-3 py-2 text-[10px] font-bold bg-white text-gray-700 rounded-lg border border-pink-100 hover:border-pink-300 hover:bg-pink-50/20 active:scale-95 transition-all text-left flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-purple-500 shrink-0"></span>
            Bargain dari Pembeli
          </button>
        </div>
      </div>

      {/* Header Info */}
      <div className="flex justify-between items-center bg-white px-2">
        <div className="flex items-center gap-2">
          <div className="relative">
            {unreadCount > 0 ? (
              <BellRing className="text-pink-500 animate-bounce" size={20} />
            ) : (
              <Bell className="text-gray-400" size={20} />
            )}
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-pink-500 text-white font-bold font-mono text-[9px] w-4 h-4 rounded-full flex items-center justify-center animate-pulse-slow">
                {unreadCount}
              </span>
            )}
          </div>
          <div>
            <h3 className="font-display font-extrabold text-sm text-gray-800">Notifikasi Akademik</h3>
            <p className="text-[10px] text-gray-400 font-medium">UIR Portal Integrasi</p>
          </div>
        </div>
        <div className="flex gap-2">
          {unreadCount > 0 && (
            <button
              onClick={onMarkAllAsRead}
              className="text-[10px] font-bold text-pink-500 hover:text-pink-600 bg-pink-50 hover:bg-pink-100/50 px-2 py-1 rounded-lg transition-all flex items-center gap-1"
            >
              <Check size={12} /> Tandai Semua Dibaca
            </button>
          )}
          {notifications.length > 0 && (
            <button
              onClick={onClearNotifications}
              className="text-[10px] font-bold text-gray-400 hover:text-red-500 bg-gray-50 hover:bg-red-50 px-2 py-1 rounded-lg transition-all flex items-center gap-1"
            >
              <Trash2 size={12} /> Bersihkan
            </button>
          )}
        </div>
      </div>

      {/* Notifications List */}
      <div id="notifications-list" className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
        {notifications.length === 0 ? (
          <div className="text-center py-12 px-4 bg-white rounded-2xl border border-pink-50/50 flex flex-col items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-pink-50 flex items-center justify-center text-pink-300 mb-3">
              <Bell size={20} />
            </div>
            <p className="text-xs font-bold text-gray-500">Tidak ada notifikasi akademik</p>
            <p className="text-[10px] text-gray-400 mt-1 max-w-[200px]">
              Gunakan simulator di atas untuk memicu notifikasi push real-time baru!
            </p>
          </div>
        ) : (
          notifications.map((notification) => (
            <div
              key={notification.id}
              className={`p-4 rounded-2xl border transition-all duration-150 relative ${
                notification.read
                  ? "bg-white border-gray-100 opacity-75"
                  : "bg-pink-50/10 border-pink-100 shadow-sm hover:bg-pink-50/20"
              }`}
            >
              {/* Unread indicator dot */}
              {!notification.read && (
                <span className="absolute top-4 right-4 w-2 h-2 rounded-full bg-pink-500 animate-pulse-slow"></span>
              )}

              <div className="flex gap-3 items-start">
                <div className="p-2 rounded-xl bg-white border border-pink-100/40 shrink-0 shadow-sm">
                  {getCategoryIcon(notification.category)}
                </div>
                <div className="flex-1 min-w-0 pr-4">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="text-[9px] font-bold tracking-wider uppercase text-gray-400">
                      {notification.category}
                    </span>
                    {getPriorityBadge(notification.priority)}
                  </div>
                  <h4 className={`text-xs font-bold leading-tight ${notification.read ? "text-gray-700" : "text-gray-900"}`}>
                    {notification.title}
                  </h4>
                  <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
                    {notification.body}
                  </p>
                  <p className="text-[9px] text-gray-400 mt-2 font-mono flex items-center gap-1">
                    <Calendar size={10} />
                    {notification.timestamp}
                  </p>
                </div>
              </div>

              {/* Action Overlay */}
              {!notification.read && (
                <button
                  onClick={() => onMarkAsRead(notification.id)}
                  className="absolute bottom-4 right-4 p-1 rounded-lg hover:bg-pink-100/50 text-pink-500 transition-all"
                  title="Tandai dibaca"
                >
                  <Check size={14} />
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
