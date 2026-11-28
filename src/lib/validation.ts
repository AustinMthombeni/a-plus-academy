import type {
  BookingStatus,
  EnquiryStatus,
  GradeRange,
  PackageType,
  BillingCycle,
} from "@/types/database";

export interface EnquiryInput {
  full_name: string;
  phone: string;
  email?: string | null;
  grade: string;
  subject_name: string;
  preferred_package: string;
  message: string;
}

export interface StudentInput {
  full_name: string;
  grade: string;
  parent_name: string;
  parent_phone: string;
  parent_email?: string | null;
  package_id?: string | null;
  hours_allocated: number;
  hours_used?: number;
  notes?: string | null;
  is_active?: boolean;
}

export interface BookingInput {
  student_id: string;
  subject_id?: string | null;
  tutor_id?: string | null;
  scheduled_at: string;
  duration_hours: number;
  status?: BookingStatus;
  notes?: string | null;
}

export interface LessonInput {
  student_id: string;
  subject_id?: string | null;
  booking_id?: string | null;
  lesson_date?: string;
  hours_taught: number;
  topic_covered: string;
  notes?: string | null;
}

export interface PackageUpdateInput {
  name: string;
  description: string;
  price_amount: number;
  billing_cycle: BillingCycle;
  package_type: PackageType;
  hours_included: number | null;
  is_active: boolean;
}

export interface SubjectInput {
  name: string;
  grade_range: GradeRange;
  description: string;
  is_active?: boolean;
}

export const ENQUIRY_STATUSES: EnquiryStatus[] = [
  "New",
  "Contacted",
  "Converted",
  "Rejected",
];

export const BOOKING_STATUSES: BookingStatus[] = [
  "Pending",
  "Confirmed",
  "Completed",
  "Cancelled",
];

export const GRADE_RANGES: GradeRange[] = [
  "Grades 7–9",
  "Grades 10–12",
  "Other",
];

export function validateEnquiryInput(
  payload: unknown
): { ok: true; data: EnquiryInput } | { ok: false; error: string } {
  if (!payload || typeof payload !== "object") {
    return { ok: false, error: "Invalid request payload." };
  }

  const raw = payload as Record<string, unknown>;
  const full_name = String(raw.full_name ?? "").trim();
  const phone = String(raw.phone ?? "").trim();
  const email = raw.email ? String(raw.email).trim() : null;
  const grade = String(raw.grade ?? "").trim();
  const subject_name = String(raw.subject_name ?? "").trim();
  const preferred_package = String(raw.preferred_package ?? "").trim();
  const message = String(raw.message ?? "").trim();

  if (full_name.length < 2) {
    return { ok: false, error: "Please provide a valid full name." };
  }
  if (phone.length < 7) {
    return { ok: false, error: "Please provide a valid phone number." };
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "Please provide a valid email address." };
  }
  if (!grade) {
    return { ok: false, error: "Please select a learner grade." };
  }
  if (!subject_name) {
    return { ok: false, error: "Please select a subject." };
  }
  if (!preferred_package) {
    return { ok: false, error: "Please select a preferred tutoring package." };
  }
  if (message.length < 5) {
    return { ok: false, error: "Please include a short message about your needs." };
  }

  return {
    ok: true,
    data: {
      full_name,
      phone,
      email,
      grade,
      subject_name,
      preferred_package,
      message,
    },
  };
}

export function validateStudentInput(
  payload: unknown
): { ok: true; data: StudentInput } | { ok: false; error: string } {
  if (!payload || typeof payload !== "object") {
    return { ok: false, error: "Invalid student payload." };
  }
  const raw = payload as Record<string, unknown>;
  const full_name = String(raw.full_name ?? "").trim();
  const grade = String(raw.grade ?? "").trim();
  const parent_name = String(raw.parent_name ?? "").trim();
  const parent_phone = String(raw.parent_phone ?? "").trim();
  const parent_email = raw.parent_email ? String(raw.parent_email).trim() : null;
  const package_id = raw.package_id ? String(raw.package_id).trim() : null;
  const hours_allocated = Number(raw.hours_allocated ?? 0);
  const hours_used = Number(raw.hours_used ?? 0);
  const notes = raw.notes ? String(raw.notes).trim() : null;
  const is_active = raw.is_active === undefined ? true : Boolean(raw.is_active);

  if (full_name.length < 2) {
    return { ok: false, error: "Student full name is required." };
  }
  if (!grade) {
    return { ok: false, error: "Student grade is required." };
  }
  if (parent_name.length < 2) {
    return { ok: false, error: "Parent or guardian name is required." };
  }
  if (parent_phone.length < 7) {
    return { ok: false, error: "Parent phone number is required." };
  }
  if (Number.isNaN(hours_allocated) || hours_allocated < 0) {
    return { ok: false, error: "Allocated hours must be 0 or greater." };
  }
  if (Number.isNaN(hours_used) || hours_used < 0) {
    return { ok: false, error: "Used hours must be 0 or greater." };
  }

  return {
    ok: true,
    data: {
      full_name,
      grade,
      parent_name,
      parent_phone,
      parent_email,
      package_id,
      hours_allocated,
      hours_used,
      notes,
      is_active,
    },
  };
}

export function validateLessonInput(
  payload: unknown
): { ok: true; data: LessonInput } | { ok: false; error: string } {
  if (!payload || typeof payload !== "object") {
    return { ok: false, error: "Invalid lesson payload." };
  }
  const raw = payload as Record<string, unknown>;
  const student_id = String(raw.student_id ?? "").trim();
  const subject_id = raw.subject_id ? String(raw.subject_id).trim() : null;
  const booking_id = raw.booking_id ? String(raw.booking_id).trim() : null;
  const lesson_date = raw.lesson_date
    ? String(raw.lesson_date).trim()
    : undefined;
  const hours_taught = Number(raw.hours_taught);
  const topic_covered = String(raw.topic_covered ?? "").trim();
  const notes = raw.notes ? String(raw.notes).trim() : null;

  if (!student_id) {
    return { ok: false, error: "Please select a student." };
  }
  if (Number.isNaN(hours_taught) || hours_taught <= 0 || hours_taught > 8) {
    return {
      ok: false,
      error: "Hours taught must be greater than 0 and at most 8.",
    };
  }
  if (topic_covered.length < 2) {
    return { ok: false, error: "Please describe the topic covered." };
  }

  return {
    ok: true,
    data: {
      student_id,
      subject_id,
      booking_id,
      lesson_date,
      hours_taught,
      topic_covered,
      notes,
    },
  };
}

export function calculateHoursRemaining(
  hoursAllocated: number,
  hoursUsed: number
): number {
  return Math.max(Number((hoursAllocated - hoursUsed).toFixed(2)), 0);
}
