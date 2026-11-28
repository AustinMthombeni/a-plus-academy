import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Navbar } from "@/components/layout/Navbar";
import { ContactForm } from "@/components/public/ContactForm";

describe("Responsive Public Components", () => {
  it("renders Navbar with mobile menu toggle and WhatsApp CTA", () => {
    render(<Navbar />);
    expect(screen.getByText("A+ Academy")).toBeTruthy();
    expect(
      screen.getByRole("button", { name: /open navigation menu/i })
    ).toBeTruthy();
    expect(screen.getByRole("link", { name: /whatsapp us/i })).toBeTruthy();
  });

  it("renders ContactForm with grade, subject, package, and message fields", () => {
    render(<ContactForm />);
    expect(screen.getByLabelText(/full name/i)).toBeTruthy();
    expect(screen.getByLabelText(/phone \/ whatsapp number/i)).toBeTruthy();
    expect(screen.getByLabelText(/learner grade/i)).toBeTruthy();
    expect(screen.getByLabelText(/^subject/i)).toBeTruthy();
    expect(screen.getByLabelText(/preferred tutoring package/i)).toBeTruthy();
    expect(screen.getByLabelText(/message & learning goals/i)).toBeTruthy();
  });
});
