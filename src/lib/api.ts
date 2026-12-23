import { getAuthToken } from "./auth";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

export interface User {
  id: number;
  fullName: string;
  email: string;
  phone: string | null;
  role: "jamaah" | "Super Admin" | "Admin" | "Customer Service" | string;
  createdAt: string;
  updatedAt: string | null;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    token: string;
  };
}

export interface ApiSuccess<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface ApiError {
  success: false;
  message: string;
  errors?: { field: string; message: string }[];
}

export type RegistrationStatus =
  | "Menunggu"
  | "Diproses"
  | "Diterima"
  | "Ditolak"
  | "Selesai";

export interface PackageItem {
  id: number;
  namaPaket: string;
  kategori: string | null;
  tujuan: string | null;
  durasi: string | null;
  harga: number;
  fasilitas: string | null;
  kuota: number | null;
  tanggalKeberangkatan: string | null;
  deskripsi: string | null;
  gambar: string | null;
  status: "Aktif" | "Tidak Aktif";
  totalPendaftaran?: number;
}

export interface JamaahDetail {
  id?: number;
  registrationId?: number;
  fullName: string;
  nik?: string | null;
  gender?: "L" | "P" | "" | null;
  birthPlace?: string | null;
  birthDate?: string | null;
  address?: string | null;
  passportNumber?: string | null;
  passportExpiry?: string | null;
  mahramName?: string | null;
}

export interface RegistrationItem {
  id: number;
  customerId: number;
  packageId: number;
  registeredAt: string;
  status: RegistrationStatus;
  adminNote: string | null;
  packageName: string;
  packageCategory: string | null;
  destination?: string | null;
  duration: string | null;
  price: number;
  departureDate: string | null;
  packageImage?: string | null;
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string | null;
  jamaah: JamaahDetail[];
}

export interface RecommendationHistoryItem {
  id: number;
  customerId?: number;
  customerName?: string;
  customerEmail?: string;
  packageId: number | null;
  packageName: string | null;
  budget: string | null;
  destination: string | null;
  duration: string | null;
  participants: number | null;
  resultName: string | null;
  status: "Belum Dipilih" | "Dipilih" | "Menjadi Pendaftaran";
  createdAt: string;
}

export interface CustomerProfile {
  id: number;
  fullName: string;
  email: string;
  phone: string | null;
  gender: "L" | "P" | null;
  birthDate: string | null;
  address: string | null;
  createdAt: string;
}

export interface CustomerDashboardData {
  profile: CustomerProfile;
  registrations: RegistrationItem[];
  recommendations: RecommendationHistoryItem[];
}

export interface ActivityLogItem {
  id: number;
  userId: number | null;
  userRole: string | null;
  userName: string | null;
  kategori: "auth" | "pendaftaran" | "rekomendasi" | "paket" | "admin" | "umum";
  aksi: string;
  deskripsi: string | null;
  metadata: Record<string, unknown> | null;
  createdAt: string;
}

export interface AdminOverviewData {
  counts: {
    totalCustomers: number;
    totalRegistrations: number;
    pendingRegistrations: number;
    processingRegistrations: number;
    approvedRegistrations: number;
    totalJamaah: number;
    activePackages: number;
    totalRecommendations: number;
    totalActivities: number;
  };
  statusDistribution: { status: RegistrationStatus; total: number }[];
  packagePopularity: {
    id: number;
    name: string;
    category: string | null;
    registrations: number;
  }[];
  dailyTrend: {
    date: string;
    pendaftaran: number;
    rekomendasi: number;
    totalAktivitas: number;
  }[];
  recentRegistrations: {
    id: number;
    customerName: string;
    customerEmail: string;
    customerPhone: string | null;
    packageName: string;
    packagePrice: number;
    status: RegistrationStatus;
    registeredAt: string;
    jamaahCount: number;
  }[];
  recentActivities: ActivityLogItem[];
}

export interface AdminCustomerSummary {
  id: number;
  fullName: string;
  email: string;
  phone: string | null;
  gender: "L" | "P" | null;
  birthDate: string | null;
  address: string | null;
  createdAt: string;
  totalRegistrations: number;
  totalJamaah: number;
  totalRecommendations: number;
  latestStatus: RegistrationStatus | null;
}

export interface AdminCustomerDetail {
  profile: CustomerProfile;
  registrations: RegistrationItem[];
  recommendations: RecommendationHistoryItem[];
}

async function handleResponse<T>(res: Response): Promise<T> {
  const json = await res.json();
  if (!res.ok) {
    throw json as ApiError;
  }
  return json as T;
}

function authHeaders(withJson = true): HeadersInit {
  const token = getAuthToken();
  const headers: Record<string, string> = {};
  if (withJson) {
    headers["Content-Type"] = "application/json";
  }
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

// ====================================
// AUTHENTICATION
// ====================================
export async function registerUser(payload: {
  fullName: string;
  email: string;
  phone?: string;
  password: string;
}): Promise<AuthResponse> {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse<AuthResponse>(res);
}

export async function loginUser(payload: {
  email: string;
  password: string;
}): Promise<AuthResponse> {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse<AuthResponse>(res);
}

// ====================================
// PUBLIC ENDPOINTS & ACTIVITY TRACKING
// ====================================
export async function fetchActivePackages(): Promise<PackageItem[]> {
  const res = await fetch(`${API_URL}/paket`);
  const json = await handleResponse<ApiSuccess<PackageItem[]>>(res);
  return json.data;
}

export async function trackWebsiteActivity(payload: {
  kategori?: "auth" | "pendaftaran" | "rekomendasi" | "paket" | "admin" | "umum";
  aksi: string;
  deskripsi?: string;
  metadata?: Record<string, unknown>;
}): Promise<void> {
  try {
    await fetch(`${API_URL}/activity/track`, {
      method: "POST",
      headers: authHeaders(true),
      body: JSON.stringify(payload),
    });
  } catch {
    // Jangan ganggu UX apabila tracking offline
  }
}

// ====================================
// CUSTOMER / JAMAAH ENDPOINTS
// ====================================
export async function fetchCustomerDashboard(): Promise<CustomerDashboardData> {
  const res = await fetch(`${API_URL}/customer/dashboard`, {
    headers: authHeaders(false),
  });
  const json = await handleResponse<ApiSuccess<CustomerDashboardData>>(res);
  return json.data;
}

export async function updateCustomerProfile(payload: {
  fullName?: string;
  phone?: string;
  gender?: "L" | "P" | "";
  birthDate?: string;
  address?: string;
}): Promise<CustomerProfile> {
  const res = await fetch(`${API_URL}/customer/profile`, {
    method: "PUT",
    headers: authHeaders(true),
    body: JSON.stringify(payload),
  });
  const json = await handleResponse<ApiSuccess<CustomerProfile>>(res);
  return json.data;
}

export async function createCustomerRegistration(payload: {
  packageId: number;
  jamaahList: JamaahDetail[];
  recommendationId?: number | null;
}): Promise<RegistrationItem> {
  const res = await fetch(`${API_URL}/customer/pendaftaran`, {
    method: "POST",
    headers: authHeaders(true),
    body: JSON.stringify(payload),
  });
  const json = await handleResponse<ApiSuccess<RegistrationItem>>(res);
  return json.data;
}

export async function addRegistrationJamaah(
  registrationId: number,
  payload: JamaahDetail
): Promise<{ id: number }> {
  const res = await fetch(`${API_URL}/customer/pendaftaran/${registrationId}/jamaah`, {
    method: "POST",
    headers: authHeaders(true),
    body: JSON.stringify(payload),
  });
  const json = await handleResponse<ApiSuccess<{ id: number }>>(res);
  return json.data;
}

export async function updateCustomerJamaah(
  jamaahId: number,
  payload: JamaahDetail
): Promise<void> {
  const res = await fetch(`${API_URL}/customer/jamaah/${jamaahId}`, {
    method: "PUT",
    headers: authHeaders(true),
    body: JSON.stringify(payload),
  });
  await handleResponse<ApiSuccess<null>>(res);
}

export async function deleteCustomerJamaah(jamaahId: number): Promise<void> {
  const res = await fetch(`${API_URL}/customer/jamaah/${jamaahId}`, {
    method: "DELETE",
    headers: authHeaders(false),
  });
  await handleResponse<ApiSuccess<null>>(res);
}

export async function saveRecommendationLog(payload: {
  budget: string;
  destination?: string;
  duration: string;
  participants?: number;
  resultName: string;
  packageId?: number | null;
  status?: "Belum Dipilih" | "Dipilih" | "Menjadi Pendaftaran";
}): Promise<{ id: number }> {
  const res = await fetch(`${API_URL}/customer/rekomendasi-log`, {
    method: "POST",
    headers: authHeaders(true),
    body: JSON.stringify(payload),
  });
  const json = await handleResponse<ApiSuccess<{ id: number }>>(res);
  return json.data;
}

// ====================================
// ADMIN ENDPOINTS
// ====================================
export async function fetchAdminOverview(): Promise<AdminOverviewData> {
  const res = await fetch(`${API_URL}/admin/overview`, {
    headers: authHeaders(false),
  });
  const json = await handleResponse<ApiSuccess<AdminOverviewData>>(res);
  return json.data;
}

export async function fetchAdminCustomers(search?: string): Promise<AdminCustomerSummary[]> {
  const params = new URLSearchParams();
  if (search) params.set("search", search);
  const res = await fetch(`${API_URL}/admin/pelanggan?${params.toString()}`, {
    headers: authHeaders(false),
  });
  const json = await handleResponse<ApiSuccess<AdminCustomerSummary[]>>(res);
  return json.data;
}

export async function fetchAdminCustomerDetail(id: number): Promise<AdminCustomerDetail> {
  const res = await fetch(`${API_URL}/admin/pelanggan/${id}`, {
    headers: authHeaders(false),
  });
  const json = await handleResponse<ApiSuccess<AdminCustomerDetail>>(res);
  return json.data;
}

export async function fetchAdminRegistrations(params?: {
  status?: string;
  search?: string;
}): Promise<RegistrationItem[]> {
  const sp = new URLSearchParams();
  if (params?.status) sp.set("status", params.status);
  if (params?.search) sp.set("search", params.search);
  const res = await fetch(`${API_URL}/admin/pendaftaran?${sp.toString()}`, {
    headers: authHeaders(false),
  });
  const json = await handleResponse<ApiSuccess<RegistrationItem[]>>(res);
  return json.data;
}

export async function updateAdminRegistrationStatus(
  registrationId: number,
  payload: { status: RegistrationStatus; adminNote?: string }
): Promise<void> {
  const res = await fetch(`${API_URL}/admin/pendaftaran/${registrationId}/status`, {
    method: "PATCH",
    headers: authHeaders(true),
    body: JSON.stringify(payload),
  });
  await handleResponse<ApiSuccess<unknown>>(res);
}

export async function fetchAdminPackages(): Promise<PackageItem[]> {
  const res = await fetch(`${API_URL}/admin/paket`, {
    headers: authHeaders(false),
  });
  const json = await handleResponse<ApiSuccess<PackageItem[]>>(res);
  return json.data;
}

export async function createAdminPackage(
  payload: Partial<PackageItem>
): Promise<PackageItem> {
  const res = await fetch(`${API_URL}/admin/paket`, {
    method: "POST",
    headers: authHeaders(true),
    body: JSON.stringify(payload),
  });
  const json = await handleResponse<ApiSuccess<PackageItem>>(res);
  return json.data;
}

export async function updateAdminPackage(
  id: number,
  payload: Partial<PackageItem>
): Promise<PackageItem> {
  const res = await fetch(`${API_URL}/admin/paket/${id}`, {
    method: "PUT",
    headers: authHeaders(true),
    body: JSON.stringify(payload),
  });
  const json = await handleResponse<ApiSuccess<PackageItem>>(res);
  return json.data;
}

export async function deleteAdminPackage(id: number): Promise<{ message: string }> {
  const res = await fetch(`${API_URL}/admin/paket/${id}`, {
    method: "DELETE",
    headers: authHeaders(false),
  });
  const json = await handleResponse<ApiSuccess<null>>(res);
  return { message: json.message };
}

export async function fetchAdminActivities(params?: {
  kategori?: string;
  search?: string;
  limit?: number;
}): Promise<{
  activities: ActivityLogItem[];
  recommendations: RecommendationHistoryItem[];
}> {
  const sp = new URLSearchParams();
  if (params?.kategori) sp.set("kategori", params.kategori);
  if (params?.search) sp.set("search", params.search);
  if (params?.limit) sp.set("limit", String(params.limit));
  const res = await fetch(`${API_URL}/admin/aktivitas?${sp.toString()}`, {
    headers: authHeaders(false),
  });
  const json = await handleResponse<
    ApiSuccess<{
      activities: ActivityLogItem[];
      recommendations: RecommendationHistoryItem[];
    }>
  >(res);
  return json.data;
}
