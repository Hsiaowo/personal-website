# Howard Ding — personal website

This portfolio presents Howard's embedded systems, hardware design, robotics, and web-development work.

Public site: https://hsiaowo.github.io/personal-website/

Source repository: https://github.com/Hsiaowo/personal-website

## Workflow

1. **Collect and verify content.** Use your latest résumé as the source for roles, dates, education, and project claims. Add actual project photos or repository links when you have them.
2. **Edit the portfolio.** Update `lib/portfolio.ts` for contact details, projects, experience, education, and skills. Update `app/page.tsx` for the introduction, About text, and section structure.
3. **Preview locally.** From this folder, run `npm install` on a fresh checkout, then `npm run dev`. Open the Local URL printed in the terminal.
4. **Review the changes.** Read the copy, check the email and profile links, and review the narrow-screen layout. Confirm any achievements or measurements are supported.
5. **Build.** Run `npm run build`. Resolve errors before publishing.
6. **Publish an update.** Commit the change and push the `main` branch to GitHub. The Pages workflow builds and publishes the static site automatically. You can also ask Codex in this project to publish the latest version.
7. **Verify the live result.** Check the GitHub Actions run, then open the public site and confirm that the revised content is present.

## File guide

| File | Purpose |
| --- | --- |
| `lib/portfolio.ts` | Profile, project, experience, education, and skills content |
| `app/page.tsx` | Page layout, introduction, About text, and contact section |
| `app/globals.css` | Colors, typography, layout, and responsive rules |
| `app/layout.tsx` | Browser title, description, and favicon metadata |
| `public/favicon.svg` | Initials icon |
| `.github/workflows/deploy-pages.yml` | Automatic GitHub Pages build and deployment |
| `scripts/prepare-github-pages.mjs` | Adjusts exported asset paths for the repository URL |
| `.openai/hosting.json` | Existing Sites project connection; preserve its project ID |

## Implementation

React and TypeScript with the generated Sites/Vinext project. GitHub Actions exports it as static files and deploys them to GitHub Pages. No database, account system, analytics, or contact-form backend is required. Contact links open the visitor's email application or your profile pages.

The source résumé's LinkedIn annotation points to `https://www.linkedin.com/in/howard-ding123`; that is the address used by the website. The original résumé PDF and phone number are not included in the site files.

Validation performed for the initial release: production build passed and the development route returned HTTP 200. Browser interaction and screenshot testing were not performed.

## Maintaining accuracy

- Verify the WARG role's “Present” status as it changes.
- Keep the expected graduation date and GPA current.
- Add project-specific repository links only when the actual destinations are known.
- Present the Delirium Monitor as a student project; do not imply clinical validation.
- Keep passwords, hosting credentials, and environment secrets out of source files.
