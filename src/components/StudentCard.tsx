import { useState } from "react";
import { StudentProfile } from "../types";
import { GraduationCap, Mail, Phone, MapPin, Award, CheckCircle, ShieldCheck, CreditCard } from "lucide-react";

interface StudentCardProps {
  student: StudentProfile;
}

export default function StudentCard({ student }: StudentCardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div id="student-card-container" className="flex flex-col items-center justify-center p-4">
      {/* Instructions */}
      <p className="text-xs text-pink-500 font-medium mb-3 flex items-center gap-1 animate-pulse-slow">
        <CreditCard size={12} /> Klik kartu untuk memutar & melihat barcode KTM
      </p>

      {/* Card Wrapper for Perspective Flip */}
      <div 
        id="ktm-interactive-card"
        className="relative w-full max-w-md h-64 cursor-pointer transition-transform duration-700 ease-in-out select-none"
        style={{ transformStyle: "preserve-3d", transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
        onClick={() => setFlipped(!flipped)}
      >
        {/* FRONT SIDE */}
        <div 
          className="absolute inset-0 w-full h-full rounded-2xl p-6 bg-gradient-to-br from-pink-50 via-white to-rose-100 border border-pink-100 shadow-lg flex flex-col justify-between overflow-hidden"
          style={{ backfaceVisibility: "hidden" }}
        >
          {/* Accent circles */}
          <div className="absolute -right-12 -top-12 w-40 h-40 bg-pink-200/30 rounded-full blur-xl pointer-events-none" />
          <div className="absolute -left-12 -bottom-12 w-40 h-40 bg-rose-200/20 rounded-full blur-xl pointer-events-none" />
          
          {/* Header */}
          <div className="flex justify-between items-start z-10">
            <div className="flex gap-3 items-center">
              <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center border border-pink-200">
                <GraduationCap className="text-pink-500" size={22} />
              </div>
              <div>
                <h3 className="font-display font-bold text-xs tracking-wider text-pink-700 uppercase">
                  Universitas Islam Riau
                </h3>
                <p className="text-[10px] text-gray-500 tracking-tight font-medium">
                  Fakultas Teknik • Informatika
                </p>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-full text-[9px] font-semibold bg-pink-100 text-pink-700 border border-pink-200 flex items-center gap-0.5 shadow-sm">
              <ShieldCheck size={10} /> KTM Digital
            </span>
          </div>

          {/* Body Info */}
          <div className="flex gap-4 items-center my-auto z-10">
            {/* Avatar / Photo */}
            <div className="relative">
              <div className="w-20 h-20 rounded-xl overflow-hidden border-2 border-pink-300 shadow-md bg-pink-100 flex items-center justify-center">
                <img 
                  src={student.avatarUrl} 
                  alt={student.fullName} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Fallback avatar if error
                    (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/adventurer/svg?seed=Nabila`;
                  }}
                />
              </div>
              <div className="absolute -bottom-1 -right-1 bg-pink-500 text-white rounded-full p-0.5 border border-white shadow-sm">
                <CheckCircle size={12} />
              </div>
            </div>

            {/* Student metadata */}
            <div className="flex-1 min-w-0">
              <h2 className="font-display font-bold text-base text-gray-800 leading-tight truncate">
                {student.fullName}
              </h2>
              <p className="font-mono text-sm font-bold text-pink-600 tracking-wider">
                {student.npm}
              </p>
              <div className="mt-2 space-y-0.5 text-[11px] text-gray-600 font-medium">
                <p className="flex items-center gap-1.5 truncate">
                  <GraduationCap size={11} className="text-pink-400" />
                  {student.programOfStudy}
                </p>
                <p className="flex items-center gap-1.5 truncate">
                  <MapPin size={11} className="text-pink-400" />
                  Riau, Indonesia
                </p>
              </div>
            </div>
          </div>

          {/* Footer Card */}
          <div className="flex justify-between items-end border-t border-pink-100/60 pt-2.5 z-10">
            <div className="text-[9px] text-gray-400">
              <p>Masa Berlaku: Selama Menjadi Mahasiswa</p>
              <p className="font-mono text-gray-300">UAS - Praktikum Mobile</p>
            </div>
            <div className="flex gap-3 text-pink-400">
              <Award size={16} className="opacity-80" />
            </div>
          </div>
        </div>

        {/* BACK SIDE */}
        <div 
          className="absolute inset-0 w-full h-full rounded-2xl p-6 bg-gradient-to-tr from-rose-50 via-pink-100 to-white border border-pink-100 shadow-lg flex flex-col justify-between overflow-hidden"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          {/* Accent stripes */}
          <div className="absolute top-8 left-0 right-0 h-8 bg-pink-900/10 pointer-events-none" />
          
          <div className="flex justify-between items-start z-10 pt-4">
            <div className="text-[10px] text-gray-600 space-y-1 font-medium">
              <p className="font-bold text-pink-800 uppercase tracking-wide">Ketentuan Kartu:</p>
              <ul className="list-disc list-inside space-y-0.5 text-[9px] text-gray-500">
                <li>Kartu ini adalah identitas resmi Mahasiswa UIR.</li>
                <li>Digunakan untuk akses perpustakaan dan laboratorium.</li>
                <li>Hak cipta dwinabiladhiyaulhaq © 2026.</li>
              </ul>
            </div>
            <div className="w-12 h-12 bg-white rounded p-1 border border-pink-200 flex items-center justify-center">
              <div className="text-[8px] font-bold text-center text-pink-500">UIR 1962</div>
            </div>
          </div>

          {/* Barcode representation */}
          <div className="flex flex-col items-center gap-1.5 z-10 bg-white/60 p-3 rounded-lg border border-pink-100/60">
            <div className="w-full flex justify-center items-center h-10 font-mono tracking-[4px] text-gray-700 font-bold overflow-hidden text-sm relative">
              {/* Fake barcode lines */}
              <div className="absolute inset-0 flex items-center justify-between px-2 opacity-80 pointer-events-none select-none">
                <div className="w-[2px] h-8 bg-gray-900" />
                <div className="w-[1px] h-8 bg-gray-900" />
                <div className="w-[4px] h-8 bg-gray-900" />
                <div className="w-[1px] h-8 bg-gray-900" />
                <div className="w-[2px] h-8 bg-gray-900" />
                <div className="w-[3px] h-8 bg-gray-900" />
                <div className="w-[1px] h-8 bg-gray-900" />
                <div className="w-[2px] h-8 bg-gray-900" />
                <div className="w-[4px] h-8 bg-gray-900" />
                <div className="w-[1px] h-8 bg-gray-900" />
                <div className="w-[3px] h-8 bg-gray-900" />
                <div className="w-[2px] h-8 bg-gray-900" />
                <div className="w-[1px] h-8 bg-gray-900" />
                <div className="w-[4px] h-8 bg-gray-900" />
                <div className="w-[2px] h-8 bg-gray-900" />
                <div className="w-[1px] h-8 bg-gray-900" />
                <div className="w-[3px] h-8 bg-gray-900" />
                <div className="w-[1px] h-8 bg-gray-900" />
                <div className="w-[4px] h-8 bg-gray-900" />
              </div>
              <span className="bg-white/95 px-1.5 py-0.5 rounded text-[10px] z-10 border border-pink-100">
                {student.npm}
              </span>
            </div>
            <span className="text-[9px] font-mono font-bold tracking-widest text-pink-700">
              *233510384-UAS-PM*
            </span>
          </div>

          <div className="text-center text-[8px] text-gray-400">
            Aplikasi Praktikum Pemrograman Mobile - KampusMarket
          </div>
        </div>
      </div>
    </div>
  );
}
