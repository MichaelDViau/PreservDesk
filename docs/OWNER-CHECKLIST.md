# Owner checklist: confirm before launch

Yellow highlighted text on the legal pages marks items that need you or an attorney.

1. **Domain.** Canonicals, sitemap, Open Graph and schema use `https://preservdesk.com` (proposed, unconfirmed). Change `SITE` in `tools/build.py` and rerun it if different.
2. **Email.** The site now uses `info@preservdesk.com`. Make sure this mailbox exists and receives mail (it only works once you own and have configured preservdesk.com). Change `EMAIL` in `tools/build.py` and rerun it to change it.
3. **Figures.** The site states 8 years, 35+ full-time clients, a 100% North America-based team, and MCS/XOOM experience, all from your instructions. The previous site said 7+ years; confirm 8.
4. **MCS and other platform names.** (XOOM was removed from the site at the owner's request.) Keep the non-affiliation wording. Do not add logos without permission.
5. **Legal entity.** Full legal name, address (if you want one shown), state/country of governing law and venue in the Terms, data retention period, email and hosting providers named in the Privacy Policy. Have an attorney review all four legal pages; remove the draft notices afterward.
6. **Mexico / California.** Confirm whether any team member or operations are in Mexico (LFPDPPP privacy notice in Spanish would be required) and your revenue/data volume against CCPA thresholds.
7. **Form delivery.** Set up a form endpoint (see README) so inquiries arrive directly instead of via the visitor's email app. Add a phone number if you want one; none is published because none was provided.
8. **Photos.** Replace placeholders via `js/photos.js`. Use redacted screenshots only. Remove client names and addresses. Our-work page states you do not perform field work; edit if that changes.
9. **Testimonials and logos.** None are included. Add only real, permitted ones.
10. **Analytics.** None installed. If added, update the Cookie and Privacy policies and add a consent control first.
11. **Search Console.** Verify the domain, submit `sitemap.xml`.

## Added with the pricing and trial update (confirm each before launch)
- **Phone and WhatsApp.** The site shows the placeholder `+1-xxx-xxx-xxxx` and a placeholder WhatsApp link. Set `PHONE` and `WA` at the top of `tools/build.py` (WhatsApp format `https://wa.me/<country code and number, digits only>`), run `python3 tools/build.py`, and publish.
- **Packages.** Basic $750 per month and Premium $1,350 per month are shown as monthly prices. Confirm the inclusions listed on `/pricing/` (business hours, 24-hour coverage, follow-up, quality check, dedicated contact, weekly report) match what you will really deliver.
- **14-day free trial.** Confirm the trial scope, any limits (volume, one account) and what happens after day 14, then put the terms in writing and consider adding them to the Terms of Use.
- **24-hour coverage.** Only promise it on Premium if the team can deliver it.
- **Pruvan.** Named on the site as a platform we work in. Confirm that is accurate.
- **Payments.** The site says you take ACH transfer, PayPal, Stripe, credit card and more. Make sure each is set up, and name the payment providers in the Privacy Policy if they will process visitor or client data. Add payment and refund terms to the Terms of Use.

## Website risk review (20-point checklist, December 19, 2026)
| # | Check | Status |
| --- | --- | --- |
| 1-2 | Privacy policy, Terms | Present, updated for trial, pricing, payments, WhatsApp. **Attorney review still needed.** |
| 3-6 | Cookie policy, consent, disclaimers (items hidden in the screenshot) | Cookie policy present. Site sets no cookies. Non-affiliation notice on the home page and footer. |
| 7 | Only necessary data | Form asks name, email, company type, service, message. Company and volume are optional. |
| 8 | Analytics tracking | None installed. If you add analytics later, update the Cookie Policy and add a consent control first. |
| 9 | Third-party embeds | None. Only outside services: FormSubmit (form delivery) and the WhatsApp link. No fonts, maps or videos from other sites. |
| 10-14 | Accessibility, alt text, contrast, keyboard forms, button labels | Automated check (axe) found no violations on all 13 pages at desktop and phone width. All images have alt text. Forms are keyboard-operable with labels. |
| 15 | Fake reviews | None on the site. Do not add reviews or testimonials that are not real and approved. |
| 16 | Unsupported claims | **You must be able to prove each of these:** 8 years, 35+ full-time clients, North American team, 24-hour coverage (Premium), dedicated point of contact, photo check on every file, 14-day free trial, "we work with" Safeguard, MSI, Five Brothers, PPW and Pruvan. Remove or soften any you cannot back up. |
| 17 | Business details | **Missing:** legal entity name, business address (if you want one shown), real phone number. The site shows the placeholder +1-xxx-xxx-xxxx. Replace it or hide it before launch. |
| 18 | Image copyright | **Confirm:** the licence for the hero office photo (stock, source not recorded); permission to show the six third-party logos; that you own or may use the job photos (some may come from client work orders). |
| 19 | Local laws | Assess state privacy laws (for example California) against your visitor numbers, and whether anyone is in Mexico. Texting or calling prospects has its own rules (see 20). |
| 20 | Other legal risks | Email outreach must follow the CAN-SPAM Act (real sender, address, unsubscribe). Texting or WhatsApp marketing needs prior consent under U.S. rules (TCPA). Free-trial and payment terms should be in a signed agreement. Confidentiality (NDA) wording promised on the site should exist as a document. |
