---
description: Standing project workflow for automatic GitHub push and Vercel production deployment after completing any task.
---

# Project Auto-Publish & Deployment Rule

Whenever a code, content, or asset task is completed in this repository (`sanjeet-portfolio-code`):

1. **Verify Build**: Run `npm run build` (`tsc --noEmit && vite build`) and confirm exit code `0` with no TypeScript or bundle errors.
2. **GitHub Update**: Stage relevant changes (`git status` first — never commit `.env` or secrets), commit with a clear message, and push to `origin main` (`https://github.com/Sanjeet3065/My-Portfolio.git`).
3. **Vercel Production Deploy**: Confirm Vercel automatically builds the new GitHub commit for project `sanjeet-chauhan`, or trigger a production deploy (`npx vercel --prod` / Vercel deployment check) until the new deployment state is `READY` at `https://sanjeet-chauhan.vercel.app`.
4. **Report Both Platforms**: Include the verified GitHub commit SHA/link and the live Vercel deployment ID/URL in the final response.
