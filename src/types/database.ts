export type UserRole = "admin" | "tutor";

export type EnquiryStatus = "New" | "Contacted" | "Converted" | "Rejected";

export type BookingStatus = "Pending" | "Confirmed" | "Completed" | "Cancelled";

export type PackageType = "one-on-one" | "group";

export type BillingCycle = "per hour" | "per month";

export type GradeRange = "Grades 7–9" | "Grades 10–12" | "Other";

export interface Profile {
  id: string;
  role: UserRole;
  full_name: string;
  email: string;
  phone: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Subject {
  id: string;
  name: string;
  grade_range: GradeRange;
  description: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface TutoringPackage {
  id: string;
  slug: string;
  name: string;
  package_type: PackageType;
  price_amount: number;
  billing_cycle: BillingCycle;
  hours_included: number | null;
  description: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Student {
  id: string;
  full_name: string;
  grade: string;
  parent_name: string;
  parent_phone: string;
  parent_email: string | null;
  package_id: string | null;
  hours_allocated: number;
  hours_used: number;
  hours_remaining: number;
  notes: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  tutoring_packages?: {
    id: string;
    name: string;
    package_type: PackageType;
    hours_included: number | null;
  } | null;
}

export interface Enquiry {
  id: string;
  full_name: string;
  phone: string;
  email: string | null;
  grade: string;
  subject_name: string;
  preferred_package: string;
  message: string;
  status: EnquiryStatus;
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface Booking {
  id: string;
  student_id: string;
  subject_id: string | null;
  tutor_id: string | null;
  scheduled_at: string;
  duration_hours: number;
  status: BookingStatus;
  notes: string | null;
  created_at: string;
  updated_at: string;
  students?: {
    id: string;
    full_name: string;
    grade: string;
    hours_remaining: number;
  } | null;
  subjects?: {
    id: string;
    name: string;
    grade_range: GradeRange;
  } | null;
  profiles?: {
    id: string;
    full_name: string;
  } | null;
}

export interface LessonRecord {
  id: string;
  student_id: string;
  booking_id: string | null;
  subject_id: string | null;
  tutor_id: string;
  lesson_date: string;
  hours_taught: number;
  topic_covered: string;
  notes: string | null;
  created_at: string;
  students?: {
    id: string;
    full_name: string;
    grade: string;
    hours_remaining: number;
  } | null;
  subjects?: {
    id: string;
    name: string;
  } | null;
  profiles?: {
    id: string;
    full_name: string;
  } | null;
}
