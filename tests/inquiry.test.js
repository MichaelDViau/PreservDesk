import assert from "node:assert/strict";
import test from "node:test";
import { CONTACT_EMAIL, createInquiryLink } from "../js/inquiry.js";

const inquiry = {
  name: "Jordan Lee",
  company: "Field Team",
  email: "jordan@example.com",
  support: "Work order processing",
  message: "I need help organizing work orders.",
};

function readDraft(input) {
  const link = createInquiryLink(input);
  const url = new URL(link);
  return {
    link,
    url,
    subject: url.searchParams.get("subject"),
    body: url.searchParams.get("body"),
  };
}

test("inquiries always address the published contact email", () => {
  const { url } = readDraft(inquiry);
  assert.equal(CONTACT_EMAIL, "perservdesk@gmail.com");
  assert.equal(url.protocol, "mailto:");
  assert.equal(url.pathname, "perservdesk@gmail.com");
  assert.deepEqual([...url.searchParams.keys()], ["subject", "body"]);
  assert.equal(url.hash, "");
});

test("subject input cannot introduce another recipient or query parameter", () => {
  const support =
    "Bids & estimates?cc=other@example.com#fragment\r\nBcc: another@example.com";
  const { link, url, subject } = readDraft({ ...inquiry, support });
  assert.equal(url.pathname, "perservdesk@gmail.com");
  assert.equal(subject, `PreservDesk inquiry — ${support}`);
  assert.deepEqual([...url.searchParams.keys()], ["subject", "body"]);
  assert.equal(url.hash, "");
  assert.doesNotMatch(link, /[\r\n]/);
});

test("user text is preserved inside the encoded body rather than URL structure", () => {
  const name = "Casey &body=overwritten#section";
  const message =
    '<script>alert("hello")</script>\nPrices: 50% + tax & subject=another';
  const { link, url, body } = readDraft({ ...inquiry, name, message });
  assert.ok(body.includes(`Name: ${name}`));
  assert.ok(body.endsWith(message));
  assert.equal(
    url.searchParams.get("subject"),
    "PreservDesk inquiry — Work order processing",
  );
  assert.deepEqual([...url.searchParams.keys()], ["subject", "body"]);
  assert.equal(url.hash, "");
  assert.ok(link.includes("%3Cscript%3E"));
  assert.ok(link.includes("50%25"));
});

test("email draft uses readable lines and keeps a multiline message intact", () => {
  const { body } = readDraft({
    ...inquiry,
    message: "First task.\nSecond task.",
  });
  assert.ok(body.startsWith("Hello PreservDesk,\r\n\r\nName: Jordan Lee\r\n"));
  assert.ok(
    body.includes(
      "Email: jordan@example.com\r\nSupport needed: Work order processing\r\n\r\n",
    ),
  );
  assert.ok(body.endsWith("First task.\nSecond task."));
});

test("a blank optional company is clear and surrounding field whitespace is removed", () => {
  const { body } = readDraft({
    ...inquiry,
    name: "  Jordan Lee  ",
    company: "   ",
    email: "  jordan@example.com  ",
    message: "\n  Please help with bids.  \n",
  });
  assert.ok(
    body.includes(
      "Name: Jordan Lee\r\nCompany: Not provided\r\nEmail: jordan@example.com\r\n",
    ),
  );
  assert.ok(body.endsWith("\r\n\r\nPlease help with bids."));
});
