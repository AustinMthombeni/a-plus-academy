import { describe, it, expect, vi, beforeEach } from "vitest";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import {
  validateEnquiryInput,
  validateStudentInput,
  validateLessonInput,
  calculateHoursRemaining,
  ENQUIRY_STATUSES,
  BOOKING_STATUSES,
} from "@/lib/validation";
import { canAccessAdminFeatures, canRecordLessons } from "@/lib/auth";
import { TUTORING_PACKAGES, SUBJECTS } from "@/data/academy";

describe("Authentication & Role-Based Access Control", () => {
  it("allows admins full administrative access and lesson recording", () => {
    expect(canAccessAdminFeatures("admin")).toBe(true);
    expect(canRecordLessons("admin")).toBe(true);
  });

  it("restricts tutors to lesson recording and hours viewing only", () => {
    expect(canAccessAdminFeatures("tutor")).toBe(false);
    expect(canRecordLessons("tutor")).toBe(true);
  });
});

describe("Enquiry Submissions", () => {
  it("accepts a valid enquiry payload", () => {
    const result = validateEnquiryInput({
      full_name: "Thabo Mokoena",
      phone: "0821234567",
      email: "thabo@example.com",
      grade: "Grade 11",
      subject_name: "Mathematics",
      preferred_package: "12 Hours Monthly",
      message: "Looking for weekly Maths support ahead of June exams.",
    });

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.full_name).toBe("Thabo Mokoena");
      expect(result.data.email).toBe("thabo@example.com");
    }
  });

  it("rejects enquiries with invalid email or missing fields", () => {
    const missingName = validateEnquiryInput({
      full_name: "A",
      phone: "0821234567",
      grade: "Grade 10",
      subject_name: "Physical Sciences",
      preferred_package: "Pay As You Go",
      message: "Need help with mechanics.",
    });
    expect(missingName.ok).toBe(false);

    const badEmail = validateEnquiryInput({
      full_name: "Lerato Ndlovu",
      phone: "0821234567",
      email: "not-an-email",
      grade: "Grade 10",
      subject_name: "Physical Sciences",
      preferred_package: "Pay As You Go",
      message: "Need help with mechanics.",
    });
    expect(badEmail.ok).toBe(false);
  });

  it("supports all required enquiry statuses", () => {
    expect(ENQUIRY_STATUSES).toEqual([
      "New",
      "Contacted",
      "Converted",
      "Rejected",
    ]);
  });
});

describe("Student Management & Hours Tracking", () => {
  it("validates student creation payloads", () => {
    const result = validateStudentInput({
      full_name: "Kagiso Dlamini",
      grade: "Grade 12",
      parent_name: "Nomsa Dlamini",
      parent_phone: "0835551234",
      hours_allocated: 12,
      hours_used: 2,
    });

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(
        calculateHoursRemaining(
          result.data.hours_allocated,
          result.data.hours_used ?? 0
        )
      ).toBe(10);
    }
  });

  it("never returns negative remaining hours", () => {
    expect(calculateHoursRemaining(6, 7.5)).toBe(0);
  });

  it("rejects negative allocated hours", () => {
    const result = validateStudentInput({
      full_name: "Kagiso Dlamini",
      grade: "Grade 12",
      parent_name: "Nomsa Dlamini",
      parent_phone: "0835551234",
      hours_allocated: -2,
    });
    expect(result.ok).toBe(false);
  });
});

describe("Booking Management & Lesson Recording", () => {
  it("supports all booking lifecycle statuses", () => {
    expect(BOOKING_STATUSES).toEqual([
      "Pending",
      "Confirmed",
      "Completed",
      "Cancelled",
    ]);
  });

  it("validates lesson recording input and bounds hours_taught", () => {
    const valid = validateLessonInput({
      student_id: "student-123",
      subject_id: "subject-456",
      hours_taught: 1.5,
      topic_covered: "Trigonometric Identities",
    });
    expect(valid.ok).toBe(true);

    const zeroHours = validateLessonInput({
      student_id: "student-123",
      hours_taught: 0,
      topic_covered: "Algebra",
    });
    expect(zeroHours.ok).toBe(false);

    const excessiveHours = validateLessonInput({
      student_id: "student-123",
      hours_taught: 12,
      topic_covered: "Algebra",
    });
    expect(excessiveHours.ok).toBe(false);
  });
});

describe("Package & Subject Configuration", () => {
  it("defines all five required tutoring packages with accurate pricing", () => {
    const prices = TUTORING_PACKAGES.map((p) => [p.name, p.priceAmount]);
    expect(prices).toEqual([
      ["Pay As You Go", 170],
      ["6 Hours Monthly", 900],
      ["12 Hours Monthly", 1620],
      ["16 Hours Monthly", 1920],
      ["Group Tutoring", 800],
    ]);
  });

  it("covers Grades 7–9 and Grades 10–12 core subjects", () => {
    const junior = SUBJECTS.filter((s) => s.gradeRange === "Grades 7–9").map(
      (s) => s.name
    );
    const senior = SUBJECTS.filter((s) => s.gradeRange === "Grades 10–12").map(
      (s) => s.name
    );

    expect(junior).toEqual(["Mathematics", "Natural Sciences"]);
    expect(senior).toEqual([
      "Mathematics",
      "Physical Sciences",
      "Life Sciences",
      "Geography",
    ]);
  });
});

describe("WhatsApp Integration", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("formats South African international WhatsApp URLs with 27827353407", () => {
    const url = buildWhatsAppUrl();
    expect(url).toContain("https://wa.me/27827353407?text=");
    expect(decodeURIComponent(url)).toContain(
      "Hello A+ Academy, I would like to enquire about tutoring services."
    );
  });
});
