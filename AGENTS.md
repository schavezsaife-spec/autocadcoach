
- Members-only lesson/project bodies (lessons after the first 3, projects after the first 2, per `GUEST_ACCESS_LIMITS`) live in `src/lib/member-content.server.ts` and reach the browser only via the auth-checked server functions in `src/lib/member-content.functions.ts`; `coach-data*.ts` hold only their metadata. Why: client-bundled content is readable by anyone regardless of the blur gate.
- Render the missing-page title with React's declarative `<title>` element in the not-found boundary; imperative document-title changes can survive navigation back to an unchanged route title.
