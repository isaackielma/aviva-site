# Aviva

The invitation-only website for Aviva (avivahousing.com): the group's home page, one page per project
(Quinta da Baleia, Ericeira Coastal Campus, Vila Regenerativa Sênior) and a contact page.

- `src/` the site (Vite, React, TypeScript). Copy lives in `src/copy/`, one file per project, in PT and EN.
- `gate/` the invite page shown to anyone without a valid code.
- `server.ts` the Bun server: checks invite codes, signs the access cookie, serves the site only to guests,
  and sends the security headers.
- `public/img/` photographs and renders, already graded and encoded as WebP at 800/1600/2400 (and 3200 for
  full-screen images).

Run locally: `bun install`, `bun run build`, then `INVITE_CODES="Test:CODE" SESSION_SECRET=<32+ random chars> bun server.ts`.

Railway variables: `INVITE_CODES` ("Name:CODE,Name:CODE"), `SESSION_SECRET`, optional `ACCESS_DAYS`.
