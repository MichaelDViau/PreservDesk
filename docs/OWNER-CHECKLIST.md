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
