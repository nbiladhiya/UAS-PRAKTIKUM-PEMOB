/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  tags: string[];
  brand: string;
  thumbnail: string;
  images: string[];
  // Additional fields for student secondhand items context
  condition?: "Sangat Baik" | "Baik" | "Layak Pakai";
  sellerName?: string;
  sellerContact?: string;
  location?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface StudentProfile {
  fullName: string;
  npm: string;
  programOfStudy: string;
  faculty: string;
  university: string;
  email: string;
  phoneNumber: string;
  avatarUrl: string;
  gpa: number;
  completedCredits: number;
  semester: number;
  academicStatus: string;
}

export interface AcademicNotification {
  id: string;
  title: string;
  body: string;
  category: "akademik" | "ujian" | "pengumuman" | "sistem";
  timestamp: string;
  read: boolean;
  priority: "rendah" | "sedang" | "tinggi";
}

export interface UserSession {
  fullName: string;
  npm: string;
  email: string;
  isLoggedIn: boolean;
  isCustomUser?: boolean; // If true, they logged in with their own mock credentials
}
