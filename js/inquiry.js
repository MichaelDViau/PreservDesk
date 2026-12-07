/** Email-draft formatting. Loads before main.js without a bundler or modules. */
(() => {
  const contactEmail = "perservdesk@gmail.com";

  function createInquiryLink({ name, company, email, support, message }) {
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

    return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  window.PreservDeskInquiry = Object.freeze({ contactEmail, createInquiryLink });
})();
