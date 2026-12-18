# Owner checklist: confirm before launch

Yellow highlighted text on the legal pages marks items that need you or an attorney.

1. **Domain.** Canonicals, sitemap, Open Graph and schema use `https://preservdesk.com` (proposed, unconfirmed). Change `SITE` in `tools/build.py` and rerun it if different.
2. **Email.** The site now uses `info@preservdesk.com`. Make sure this mailbox exists and receives mail (it only works once you own and have configured preservdesk.com). Change `EMAIL` in `tools/build.py` and rerun it to change it.
3. **Figures.** The site states 8 years, 35+ full-time clients, a 100% North America-based team, and MCS/XOOM experience, all from your instructions. The previous site said 7+ years; confirm 8.
4. **MCS/XOOM.** Keep the non-affiliation wording. Do not add logos without permission.
5. **Legal entity.** Full legal name, address (if you want one shown), state/country of governing law and venue in the Terms, data retention period, email and hosting providers named in the Privacy Policy. Have an attorney review all four legal pages; remove the draft notices afterward.
6. **Mexico / California.** Confirm whether any team member or operations are in Mexico (LFPDPPP privacy notice in Spanish would be required) and your revenue/data volume against CCPA thresholds.
7. **Form delivery.** Set up a form endpoint (see README) so inquiries arrive directly instead of via the visitor's email app. Add a phone number if you want one; none is published because none was provided.
8. **Photos.** Replace placeholders via `js/photos.js`. Use redacted screenshots only. Remove client names and addresses. Our-work page states you do not perform field work; edit if that changes.
9. **Testimonials and logos.** None are included. Add only real, permitted ones.
10. **Analytics.** None installed. If added, update the Cookie and Privacy policies and add a consent control first.
11. **Search Console.** Verify the domain, submit `sitemap.xml`.
