# Recruitment release gate
This change adds a public write-only application intake and private CMS inbox. It does not enable intake without Turnstile configuration. Never commit secrets.

1. Run the existing GitHub CI on this branch. Apply the migration to an isolated D1 database and test with synthetic applications only. Test all four form workflows and unauthorized admin access; validate failure recovery and keyboard/mobile navigation.
2. Configure a free Turnstile widget restricted to racerblur.github.io. Bind TURNSTILE_SITE_KEY as a public variable and TURNSTILE_SECRET as a Worker secret. Use a staging Worker and isolated D1 for tests first; do not reuse live data.
3. Before deploying to the existing Planning Hub, verify the D1 recovery bookmark, confirm the target DB and Access application, and apply migration 0003. Deploy CMS code; verify existing routes and admin access remain intact. No seed data in live intake. Verify the production configuration endpoint and submission gating; do not submit fabricated personal records to live D1.
4. Only when the secure intake is operational, publish the separate proposal recruitment branch. Confirm the four public entry links, CSP/Turnstile behavior, and form workflow. Confirm the private inbox is visible to authorized organizers only.
5. If rollback needed, revert website changes first, then revert Worker deployment. Preserve the additive table and any actual applications. Do not delete records as part of rollback.
