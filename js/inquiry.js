/** Keep email formatting separate from browser interactions for easy testing. */
export const CONTACT_EMAIL = "perservdesk@gmail.com";

export function createInquiryLink({ name, company, email, support, message }) {
  const subject = `PreservDesk inquiry — ${support}`;
  const body = [
    "Hello PreservDesk,",
    "",
    `Name: ${name.trim()}`,
    `Company: ${company.trim() || "Not provided"}`,
    `Email: ${email.trim()}`,
    `Support needed: ${support}`,
    "",
    message.trim(),
  ].join("\r\n");

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
