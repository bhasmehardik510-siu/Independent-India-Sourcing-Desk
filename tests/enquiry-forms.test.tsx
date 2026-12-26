import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import ContactPage from "@/app/contact/page";
import { EnquiryPortal } from "@/components/forms/EnquiryPortal";
import { InternationalEnquiryForm } from "@/components/forms/InternationalEnquiryForm";
import { NationalEnquiryForm } from "@/components/forms/NationalEnquiryForm";
import { siteConfig } from "@/config/site";
import {
  ASSISTANCE_TYPE_OPTIONS,
  DELIVERY_TERM_OPTIONS,
  PRODUCT_CATEGORY_OPTIONS,
} from "@/lib/enquiry-schema";

let mockSearchParams = new URLSearchParams();
const mockReplace = vi.fn();

vi.mock("next/navigation", () => ({
  useSearchParams: () => mockSearchParams,
  useRouter: () => ({ replace: mockReplace }),
  usePathname: () => "/contact",
}));

function fillValidNationalForm() {
  fireEvent.change(screen.getByLabelText(/Full name/i), {
    target: { value: "Aarav Deshmukh" },
  });
  fireEvent.change(screen.getByLabelText(/Company name/i), {
    target: { value: "Vidarbha Foods Pvt Ltd" },
  });
  fireEvent.change(screen.getByLabelText(/Work email/i), {
    target: { value: "aarav@vidarbhafoods.in" },
  });
  fireEvent.change(screen.getByLabelText(/Phone number/i), {
    target: { value: "+91 98230 11122" },
  });
  fireEvent.change(screen.getByLabelText(/City & State/i), {
    target: { value: "Nagpur, Maharashtra" },
  });
  fireEvent.change(screen.getByLabelText(/Product category/i), {
    target: { value: PRODUCT_CATEGORY_OPTIONS[0] },
  });
  fireEvent.change(screen.getByLabelText(/Product specifications/i), {
    target: {
      value: "5-ply kraft corrugated cartons, 180 GSM top, moisture resistant.",
    },
  });
  fireEvent.change(screen.getByLabelText(/Estimated order quantity/i), {
    target: { value: "10,000 cartons per batch" },
  });
  fireEvent.change(screen.getByLabelText(/Delivery location/i), {
    target: { value: "MIDC Hingna, Nagpur" },
  });
  fireEvent.change(screen.getByLabelText(/Target timeline/i), {
    target: { value: "Q2 2027" },
  });
  fireEvent.change(screen.getByLabelText(/Type of assistance/i), {
    target: { value: ASSISTANCE_TYPE_OPTIONS[0] },
  });
  fireEvent.change(screen.getByLabelText(/Additional notes/i), {
    target: { value: "Target budget around INR 38 per unit ex-factory." },
  });
  fireEvent.click(screen.getByRole("checkbox"));
}

function fillValidInternationalForm() {
  fireEvent.change(screen.getByLabelText(/Full name/i), {
    target: { value: "Claire Bennett" },
  });
  fireEvent.change(screen.getByLabelText(/Company name/i), {
    target: { value: "Harbour Goods Ltd" },
  });
  fireEvent.change(screen.getByLabelText(/Business email/i), {
    target: { value: "claire@harbourgoods.co.uk" },
  });
  fireEvent.change(screen.getByLabelText(/^Country/i), {
    target: { value: "United Kingdom" },
  });
  fireEvent.change(screen.getByLabelText(/Product category/i), {
    target: { value: PRODUCT_CATEGORY_OPTIONS[1] },
  });
  fireEvent.change(screen.getByLabelText(/Technical specifications/i), {
    target: {
      value: "Dehydrated red onion flakes, 8-15mm, max 5% moisture, bulk 25kg bags.",
    },
  });
  fireEvent.change(screen.getByLabelText(/Required quantity/i), {
    target: { value: "12 MT initial trial" },
  });
  fireEvent.change(screen.getByLabelText(/Destination country/i), {
    target: { value: "United Kingdom" },
  });
  fireEvent.change(screen.getByLabelText(/Delivery terms/i), {
    target: { value: DELIVERY_TERM_OPTIONS[1] },
  });
  fireEvent.change(screen.getByLabelText(/Target timeline/i), {
    target: { value: "Within 10 weeks" },
  });
  fireEvent.change(screen.getByLabelText(/Type of assistance/i), {
    target: { value: ASSISTANCE_TYPE_OPTIONS[2] },
  });
  fireEvent.click(screen.getByRole("checkbox"));
}

beforeEach(() => {
  mockSearchParams = new URLSearchParams();
  mockReplace.mockReset();
  vi.restoreAllMocks();
});

afterEach(() => {
  cleanup();
});

describe("NationalEnquiryForm", () => {
  it("renders focusable role=alert error summary linking to invalid fields and preserves partially entered values on submit", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    render(<NationalEnquiryForm />);

    const fullNameInput = screen.getByLabelText(/Full name/i);
    const emailInput = screen.getByLabelText(/Work email/i);

    // Blurring an untouched empty field should NOT show a validation error
    fireEvent.blur(fullNameInput);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();

    // Enter partial values: valid name, invalid non-empty email
    fireEvent.change(fullNameInput, { target: { value: "Aarav Deshmukh" } });
    fireEvent.change(emailInput, { target: { value: "not-an-email" } });
    fireEvent.blur(emailInput);
    expect(
      screen.getByText(/Please enter a valid work email address/i)
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: /Submit National Sourcing Brief/i })
    );

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveAttribute("tabindex", "-1");
    expect(alert).toHaveFocus();

    const links = within(alert).getAllByRole("link");
    expect(links.length).toBeGreaterThanOrEqual(5);
    expect(
      links.every((link) => (link.getAttribute("href") ?? "").startsWith("#"))
    ).toBe(true);

    // Partially entered values must remain intact
    expect(fullNameInput).toHaveValue("Aarav Deshmukh");
    expect(emailInput).toHaveValue("not-an-email");
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("displays explicit SMTP_NOT_CONFIGURED diagnostic error listing missingEnvVars and preserves entered values", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({
          ok: false,
          code: "SMTP_NOT_CONFIGURED",
          missingEnvVars: ["SMTP_HOST"],
          referenceId: "ENQ-20261227-0042",
          message:
            "Email notification is not configured on this server.",
        }),
        { status: 503, headers: { "Content-Type": "application/json" } }
      )
    );

    render(<NationalEnquiryForm />);
    fillValidNationalForm();

    fireEvent.click(
      screen.getByRole("button", { name: /Submit National Sourcing Brief/i })
    );

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveFocus();
    expect(within(alert).getByText(/SMTP_HOST/)).toBeInTheDocument();
    expect(
      within(alert).getAllByText(/not yet configured|not configured/i).length
    ).toBeGreaterThanOrEqual(1);
    expect(within(alert).getByText(/ENQ-20261227-0042/)).toBeInTheDocument();

    // Must never display fake confirmation / success text
    expect(
      screen.queryByText(/Sourcing Brief Submitted/i)
    ).not.toBeInTheDocument();

    // Must preserve all entered values
    expect(screen.getByLabelText(/Full name/i)).toHaveValue("Aarav Deshmukh");
    expect(screen.getByLabelText(/Company name/i)).toHaveValue(
      "Vidarbha Foods Pvt Ltd"
    );
    expect(screen.getByLabelText(/Work email/i)).toHaveValue(
      "aarav@vidarbhafoods.in"
    );
    expect(fetchSpy).toHaveBeenCalledWith(
      "/api/enquiry",
      expect.objectContaining({ method: "POST" })
    );
  });

  it("renders confirmation with referenceId and 2-working-day commitment when POST /api/enquiry returns 200", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({
          ok: true,
          referenceId: "ENQ-20261227-0001",
          acknowledgedWithin: "2 working days",
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      )
    );

    render(<NationalEnquiryForm />);
    fillValidNationalForm();

    fireEvent.click(
      screen.getByRole("button", { name: /Submit National Sourcing Brief/i })
    );

    expect(
      await screen.findByText(/Sourcing Brief Submitted/i)
    ).toBeInTheDocument();
    expect(screen.getByText("ENQ-20261227-0001")).toBeInTheDocument();
    expect(
      screen.getByText(siteConfig.responseCommitment)
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Submit Another Brief/i })
    ).toBeInTheDocument();
  });

  it("contains zero file upload inputs, includes hidden honeypot field, and states non-agency-relationship disclaimer", () => {
    const { container } = render(<NationalEnquiryForm />);

    expect(container.querySelectorAll('input[type="file"]')).toHaveLength(0);

    const honeypot = container.querySelector('input[name="companyWebsite"]');
    expect(honeypot).toBeInTheDocument();
    expect(honeypot).toHaveAttribute("tabindex", "-1");
    expect(honeypot).toHaveAttribute("autocomplete", "off");
    expect(honeypot).toHaveAttribute("aria-hidden", "true");

    expect(
      screen.getByText(/does not create a client-agency relationship/i)
    ).toBeInTheDocument();
    expect(screen.getAllByText(/INR/i).length).toBeGreaterThanOrEqual(1);
  });
});

describe("InternationalEnquiryForm", () => {
  it("contains zero file upload inputs, includes honeypot, frames delivery terms as manufacturer quotation assumptions, and handles 200 submission", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({
          ok: true,
          referenceId: "ENQ-20261227-0009",
          acknowledgedWithin: "2 working days",
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      )
    );

    const { container } = render(<InternationalEnquiryForm />);

    expect(container.querySelectorAll('input[type="file"]')).toHaveLength(0);
    expect(
      container.querySelector('input[name="companyWebsite"]')
    ).toBeInTheDocument();
    expect(
      screen.getByText(/does not create a client-agency relationship/i)
    ).toBeInTheDocument();
    expect(
      screen.getAllByText(/manufacturer quotation term assumptions/i).length
    ).toBeGreaterThanOrEqual(1);

    fillValidInternationalForm();
    fireEvent.click(
      screen.getByRole("button", {
        name: /Submit International Sourcing Brief/i,
      })
    );

    await waitFor(() => {
      expect(screen.getByText("ENQ-20261227-0009")).toBeInTheDocument();
    });
    expect(
      screen.getByText(siteConfig.responseCommitment)
    ).toBeInTheDocument();
  });

  it("preserves server-returned fieldErrors from a 400 VALIDATION_ERROR response and focuses the error summary", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({
          ok: false,
          code: "VALIDATION_ERROR",
          fieldErrors: {
            businessEmail: ["Business email domain rejected by server check."],
          },
        }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      )
    );

    render(<InternationalEnquiryForm />);
    fillValidInternationalForm();

    fireEvent.click(
      screen.getByRole("button", {
        name: /Submit International Sourcing Brief/i,
      })
    );

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveFocus();
    expect(
      within(alert).getByRole("link", {
        name: /Business email domain rejected by server check/i,
      })
    ).toHaveAttribute("href", "#intl-businessEmail");
    expect(screen.getByLabelText(/Company name/i)).toHaveValue(
      "Harbour Goods Ltd"
    );
  });
});

describe("EnquiryPortal & ContactPage", () => {
  it("reads ?type=international from URL search params and syncs tab changes via router.replace", () => {
    mockSearchParams = new URLSearchParams("type=international");
    render(<EnquiryPortal />);

    const intlTab = screen.getByRole("tab", {
      name: /International Buyers/i,
    });
    const natTab = screen.getByRole("tab", {
      name: /Indian Buyers/i,
    });

    expect(intlTab).toHaveAttribute("aria-selected", "true");
    expect(natTab).toHaveAttribute("aria-selected", "false");
    expect(
      screen.getByRole("textbox", { name: /Destination country/i })
    ).toBeInTheDocument();

    fireEvent.click(natTab);
    expect(mockReplace).toHaveBeenCalledWith("/contact?type=national", {
      scroll: false,
    });
    expect(natTab).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByRole("textbox", { name: /City & State/i })
    ).toBeInTheDocument();
  });

  it("renders ContactPage with Suspense boundary, disclaimer, and zero file inputs", () => {
    const { container } = render(<ContactPage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Submit a Sourcing Brief/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getAllByText(siteConfig.responseCommitment).length
    ).toBeGreaterThanOrEqual(1);
    expect(
      screen.getAllByText(/does not create a client-agency relationship/i)
        .length
    ).toBeGreaterThanOrEqual(1);
    expect(container.querySelectorAll('input[type="file"]')).toHaveLength(0);
  });
});
