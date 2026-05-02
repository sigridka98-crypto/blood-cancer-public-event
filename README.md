# World Leukemia Day Application Portal

This project is currently focused on the public registration site for:

- a public nonprofit application flow
- a local backend submission flow that can later be swapped to Supabase

## Included flows

- Landing page with fundraising platform overview
- Multi-step registration form
- Video upload or external video link submission
- Document upload for verification
- Success page after submission
- Server-side application submission route
- Local file storage for uploaded assets
- Local JSON persistence for submitted application records

## Tech stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Supabase Auth, Database, and Storage

## Environment variables

Create `.env.local` with:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

## Current backend mode

The public application flow currently works without Supabase credentials.

When a user submits:

- the frontend sends `multipart/form-data` to `/api/applications`
- the server validates the submission
- uploaded files are written into `public/uploads`
- application and document metadata are saved into `.data/applications.json`

Generated runtime data is ignored by git.

## Supabase setup later

1. Create a new Supabase project.
2. Run the SQL in [supabase/schema.sql](/c:/Users/sigri/blood-cancer-event/supabase/schema.sql:1).
3. In Supabase Auth, create your team users.
4. The public registration flow will work after the database and buckets are created.
5. Admin setup can be layered on later when you are ready for review tooling.

Example using the Supabase dashboard or admin tooling:

```json
{
  "role": "admin"
}
```

The schema already leaves room for admin review later, but the first build focus is the public registration experience.

## Local development

Install dependencies and run the dev server:

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Main routes

- `/` public landing page
- `/apply` nonprofit application form
- `/apply/success` submission confirmation
- `/terms` platform terms
## Notes

- This version does not automate approval emails.
- Public users can submit applications through the local backend flow.
- Uploaded files are stored locally until you are ready to move to Supabase storage.
- The Supabase schema remains in the repo so the later migration path is already mapped out.

## Current environment blocker

The workspace currently does not have `node` or `npm` available in the shell, so dependencies could not be installed or verified locally yet. The app structure is ready for installation once Node.js is available on this machine.
