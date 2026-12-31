import type { ContactFormData } from "./contact-validation";

export function createContactMailtoUrl(data: Pick<ContactFormData, "email" | "message">): string {
  const subject = encodeURIComponent("Portfolio contact");
  const body = encodeURIComponent(`From: ${data.email}\n\n${data.message}`);
  return `mailto:brianbett756@gmail.com?subject=${subject}&body=${body}`;
}

export function openContactDraft(data: Pick<ContactFormData, "email" | "message">): void {
  window.location.assign(createContactMailtoUrl(data));
}
