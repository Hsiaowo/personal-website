# Howard Ding — personal website

This portfolio presents Howard's embedded systems, hardware design, robotics, and web-development work.

Site address: https://howard-engineering.smoky-mite-1616.chatgpt.site

## Workflow

1. **Collect and verify content.** Use your latest résumé as the source for roles, dates, education, and project claims. Add actual project photos or repository links when you have them.
2. **Edit the portfolio.** Update `lib/portfolio.ts` for contact details, projects, experience, education, and skills. Update `app/page.tsx` for the introduction, About text, and section structure.
3. **Preview locally.** From this folder, run `npm install` on a fresh checkout, then `npm run dev`. Open the Local URL printed in the terminal.
4. **Review the changes.** Read the copy, check the email and profile links, and review the narrow-screen layout. Confirm any achievements or measurements are supported.
5. **Build.** Run `npm run build`. Resolve errors before publishing.
6. **Publish an update.** Ask Codex in this project: “Publish the latest version of my portfolio to the existing public site.” Codex uses the site recorded in `.openai/hosting.json`, saves the exact source, packages the build, and publishes it to the same address.
7. **Verify the live result.** Open the published URL and check that the revised content is present.

## File guide

| File | Purpose |
| --- | --- |
| `lib/portfolio.ts` | Profile, project, experience, education, and skills content |
| `app/page.tsx` | Page layout, introduction, About text, and contact section |
| `app/globals.css` | Colors, typography, layout, and responsive rules |
| `app/layout.tsx` | Browser title, description, and favicon metadata |
| `public/favicon.svg` | Initials icon |
| `.openai/hosting.json` | Existing Sites project connection; preserve its project ID |

## Implementation

React and TypeScript with the generated Sites/Vinext project, deployed as a Cloudflare-compatible Worker. No database, account system, analytics, or contact-form backend is required. Contact links open the visitor's email application or your profile pages.

The source résumé's LinkedIn annotation points to `https://www.linkedin.com/in/howard-ding123`; that is the address used by the website. The original résumé PDF and phone number are not included in the site files.

Validation performed for the initial release: production build passed and the development route returned HTTP 200. Browser interaction and screenshot testing were not performed.

## Maintaining accuracy

- Verify the WARG role's “Present” status as it changes.
- Keep the expected graduation date and GPA current.
- Add project-specific repository links only when the actual destinations are known.
- Present the Delirium Monitor as a student project; do not imply clinical validation.
- Keep passwords, hosting credentials, and environment secrets out of source files.
