export const DEFAULT_CONTACT = {
  email: "acneo51@gmail.com",
  phone: "+91 8141001515",
  linkedInUrl: "https://www.linkedin.com/in/nitesh-malviya-2b7615177",
};

/**
 * Resolves a digits-only E.164-ready WhatsApp phone number,
 * falling back to Nitesh Malviya's official number when unset or placeholder.
 */
export function resolveWhatsAppNumber(rawPhone?: string | null): string {
  if (!rawPhone || /00000|placeholder/i.test(rawPhone)) {
    return "918141001515";
  }
  const digits = rawPhone.replace(/\D/g, "");
  if (!digits) return "918141001515";
  return digits.length === 10 ? `91${digits}` : digits;
}

export function buildWhatsAppUrl(rawPhone?: string | null, message?: string): string {
  const number = resolveWhatsAppNumber(rawPhone);
  const text =
    message?.trim() ||
    "Hello Nitesh ji, I visited your website and would like to connect regarding an enquiry.";
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
