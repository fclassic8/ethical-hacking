# ROOTFORGE

**Learn. Explore. Secure.**

ROOTFORGE is being built in small, testable stages as an original cybersecurity learning platform. The new Next.js application lives in `rootforge/`. The earlier HACKER C app is preserved at the repository root until the replacement is verified; it has not been deleted or migrated.

## First milestone: working frontend foundation

The current ROOTFORGE app includes:

- Original dark ROOTFORGE branding and responsive landing page.
- Working page navigation to the course library, learning paths, and platform sections.
- Honest empty states: no sample courses, learner statistics, or authored course material are presented as real.
- A production-buildable Next.js and TypeScript setup.

Authentication, Supabase/PostgreSQL, courses, lessons, dashboards, quizzes, and labs are not connected yet. They will be added and tested in later milestones. The learning-path illustration is a clearly labeled design preview, not saved student progress.

## Run ROOTFORGE locally

Install Node.js 20.9 or newer, then run:

```sh
cd rootforge
npm install
npm run dev
```

Open `http://localhost:3000`. To verify a production build:

```sh
npm run lint
npm run build
npm start
```

## Planned milestones

1. Confirm and refine the responsive ROOTFORGE frontend.
2. Connect Supabase/PostgreSQL and implement authentication, profiles, and role permissions.
3. Add admin course authoring, student enrollment, lessons, and progress.
4. Add learning paths, quizzes, assessments, and certificates.
5. Add isolated simulated labs and CTF challenges.
6. Consider subscriptions, AI assistance, community, and analytics.

The course owner will provide original course materials. Hands-on security practice must stay within controlled labs or systems with explicit authorization. Student-supplied commands must never run directly on the application server.
