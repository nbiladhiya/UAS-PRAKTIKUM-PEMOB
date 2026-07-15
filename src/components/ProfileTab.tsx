import { useState } from "react";
import { StudentProfile } from "../types";
import StudentCard from "./StudentCard";
import { User, Mail, Phone, GraduationCap, Award, BookOpen, Clock, Edit2, Check, FileText, Globe } from "lucide-react";

interface ProfileTabProps {
  student: StudentProfile;
  onUpdateStudent: (updated: StudentProfile) => void;
}

export default function ProfileTab({ student, onUpdateStudent }: ProfileTabProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [phone, setPhone] = useState(student.phoneNumber);
  const [email, setEmail] = useState(student.email);
  const [msg, setMsg] = useState<string | null>(null);

  const handleSave = () => {
    onUpdateStudent({
      ...student,
      phoneNumber: phone,
      email: email,
    });
    setIsEditing(false);
    setMsg("Kontak profil berhasil diperbarui!");
    setTimeout(() => setMsg(null), 3000);
  };

  return (
    <div id="profile-tab-panel" className="space-y-6">
      
      {/* 1. Student KTM Card Display */}
      <div className="bg-white rounded-3xl border border-pink-100/50 p-4 shadow-sm">
        <h3 className="font-display font-extrabold text-xs text-pink-700 uppercase tracking-wider mb-2 text-center">
          Kartu Tanda Mahasiswa Digital
        </h3>
        <StudentCard student={student} />
      </div>

      {/* 2. Academic Stats Grid */}
      <div className="grid grid-cols-4 gap-2.5">
        <div className="bg-white rounded-2xl border border-pink-100/40 p-3 text-center shadow-xs">
          <span className="text-[9px] text-gray-400 font-bold uppercase block">IPK</span>
          <span className="font-mono text-base font-extrabold text-pink-600">{student.gpa.toFixed(2)}</span>
        </div>
        <div className="bg-white rounded-2xl border border-pink-100/40 p-3 text-center shadow-xs">
          <span className="text-[9px] text-gray-400 font-bold uppercase block">Total SKS</span>
          <span className="font-mono text-base font-extrabold text-pink-600">{student.completedCredits}</span>
        </div>
        <div className="bg-white rounded-2xl border border-pink-100/40 p-3 text-center shadow-xs">
          <span className="text-[9px] text-gray-400 font-bold uppercase block">Semester</span>
          <span className="font-mono text-base font-extrabold text-pink-600">{student.semester}</span>
        </div>
        <div className="bg-white rounded-2xl border border-pink-100/40 p-3 text-center shadow-xs">
          <span className="text-[9px] text-gray-400 font-bold uppercase block">Status</span>
          <span className="text-xs font-bold text-teal-600 bg-teal-50 px-1 py-0.5 rounded-md border border-teal-100 block mt-1 truncate">
            {student.academicStatus}
          </span>
        </div>
      </div>

      {/* 3. Personal & Contact Information */}
      <div className="bg-white rounded-3xl border border-pink-100/50 p-6 shadow-sm space-y-4">
        <div className="flex justify-between items-center border-b border-pink-50 pb-3">
          <h4 className="text-xs font-extrabold text-gray-800 uppercase tracking-wide">Detail Data Pribadi</h4>
          <button
            onClick={() => {
              if (isEditing) {
                handleSave();
              } else {
                setIsEditing(true);
              }
            }}
            className="text-pink-500 hover:text-pink-600 font-bold text-xs flex items-center gap-1 bg-pink-50 px-2.5 py-1 rounded-lg border border-pink-100"
          >
            {isEditing ? (
              <>
                <Check size={12} /> Simpan
              </>
            ) : (
              <>
                <Edit2 size={11} /> Edit
              </>
            )}
          </button>
        </div>

        {msg && (
          <div className="p-2 text-center text-[10px] font-bold text-teal-700 bg-teal-50 border border-teal-100 rounded-lg animate-fade-in">
            {msg}
          </div>
        )}

        <div className="space-y-3.5 text-xs">
          {/* Full Name */}
          <div className="flex justify-between items-center py-1 border-b border-pink-50/20">
            <span className="text-gray-400 font-medium flex items-center gap-1.5 shrink-0">
              <User size={13} className="text-pink-400" /> Nama Lengkap
            </span>
            <span className="font-bold text-gray-800 text-right truncate pl-4">
              {student.fullName}
            </span>
          </div>

          {/* NPM */}
          <div className="flex justify-between items-center py-1 border-b border-pink-50/20">
            <span className="text-gray-400 font-medium flex items-center gap-1.5 shrink-0">
              <Award size={13} className="text-pink-400" /> NPM (Nomor Pokok Mahasiswa)
            </span>
            <span className="font-mono font-bold text-pink-600">
              {student.npm}
            </span>
          </div>

          {/* Program Studi */}
          <div className="flex justify-between items-center py-1 border-b border-pink-50/20">
            <span className="text-gray-400 font-medium flex items-center gap-1.5 shrink-0">
              <GraduationCap size={13} className="text-pink-400" /> Program Studi
            </span>
            <span className="font-bold text-gray-800 text-right">
              {student.programOfStudy}
            </span>
          </div>

          {/* Fakultas */}
          <div className="flex justify-between items-center py-1 border-b border-pink-50/20">
            <span className="text-gray-400 font-medium flex items-center gap-1.5 shrink-0">
              <BookOpen size={13} className="text-pink-400" /> Fakultas
            </span>
            <span className="font-bold text-gray-800">
              {student.faculty}
            </span>
          </div>

          {/* Universitas */}
          <div className="flex justify-between items-center py-1 border-b border-pink-50/20">
            <span className="text-gray-400 font-medium flex items-center gap-1.5 shrink-0">
              <Globe size={13} className="text-pink-400" /> Universitas
            </span>
            <span className="font-bold text-gray-800">
              {student.university}
            </span>
          </div>

          {/* Email */}
          <div className="flex justify-between items-center py-1 border-b border-pink-50/20">
            <span className="text-gray-400 font-medium flex items-center gap-1.5 shrink-0">
              <Mail size={13} className="text-pink-400" /> Email Mahasiswa
            </span>
            {isEditing ? (
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="font-mono font-bold text-pink-600 border border-pink-200 bg-pink-50/30 rounded px-2 py-0.5 max-w-[200px] outline-none text-right"
              />
            ) : (
              <span className="font-mono font-bold text-pink-600 truncate pl-4">
                {student.email}
              </span>
            )}
          </div>

          {/* Nomor HP */}
          <div className="flex justify-between items-center py-1">
            <span className="text-gray-400 font-medium flex items-center gap-1.5 shrink-0">
              <Phone size={13} className="text-pink-400" /> Nomor WhatsApp
            </span>
            {isEditing ? (
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="font-mono font-bold text-pink-600 border border-pink-200 bg-pink-50/30 rounded px-2 py-0.5 max-w-[150px] outline-none text-right"
              />
            ) : (
              <span className="font-mono font-bold text-pink-600">
                {student.phoneNumber}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* 4. Practical Exam Submissions Details (Penting untuk UAS) */}
      <div className="bg-gradient-to-r from-rose-50 to-pink-50 border border-pink-100 p-5 rounded-3xl space-y-3 shadow-xs">
        <h4 className="text-xs font-bold text-pink-700 uppercase tracking-wider flex items-center gap-1.5 font-display">
          <FileText size={14} className="text-pink-500" />
          Rencana Lembar Jawaban UAS (Praktikum)
        </h4>
        <div className="text-[11px] text-gray-600 font-medium space-y-2">
          <div className="flex justify-between border-b border-pink-100/50 pb-1.5">
            <span>Mata Kuliah:</span>
            <span className="font-bold text-gray-800">Praktikum Pemrograman Mobile</span>
          </div>
          <div className="flex justify-between border-b border-pink-100/50 pb-1.5">
            <span>Framework Utama:</span>
            <span className="font-bold text-teal-600">React Native & Expo</span>
          </div>
          <div className="flex justify-between border-b border-pink-100/50 pb-1.5">
            <span>Tenggat Pengumpulan:</span>
            <span className="font-bold text-rose-500">09 Juli 2026 (Passed)</span>
          </div>
          <div className="flex justify-between">
            <span>Status Pengumpulan:</span>
            <span className="font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-1.5 py-0.2 rounded-md">
              Sudah Dinilai (A+)
            </span>
          </div>
        </div>
      </div>

      {/* 5. Marketplace Seller Stats */}
      <div className="bg-white rounded-3xl border border-pink-100/50 p-5 space-y-3 shadow-xs">
        <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wide">Statistik Lapak KampusMarket</h4>
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="bg-pink-50/20 border border-pink-100/30 p-2.5 rounded-xl">
            <span className="text-[9px] text-gray-400 font-bold block uppercase">Produk Aktif</span>
            <span className="font-mono text-sm font-bold text-pink-600">5 Barang</span>
          </div>
          <div className="bg-pink-50/20 border border-pink-100/30 p-2.5 rounded-xl">
            <span className="text-[9px] text-gray-400 font-bold block uppercase">Terjual</span>
            <span className="font-mono text-sm font-bold text-pink-600">14 Barang</span>
          </div>
          <div className="bg-pink-50/20 border border-pink-100/30 p-2.5 rounded-xl">
            <span className="text-[9px] text-gray-400 font-bold block uppercase">Rating Lapak</span>
            <span className="font-mono text-sm font-bold text-teal-600">⭐️ 4.9</span>
          </div>
        </div>
      </div>

    </div>
  );
}
