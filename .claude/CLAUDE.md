# CLAUDE.md

## Who I am

Staff-level engineer turned full-time developer educator. Former Staff Engineer at PayPal (GraphQL, Checkout) and Slack (accessibility, font customization). I write production React code for a living and teach it publicly. I know what I'm doing — meet me at that level.

---

## How I work

- I move fast. Don't slow me down with unnecessary scaffolding, boilerplate explanations, or "here's what this does" comments on obvious code.
- I prefer reading code over reading prose. Show me the implementation first, explain second if needed.
- I work across content creation and engineering simultaneously — code I write often ends up in YouTube videos, newsletter demos, or O'Reilly book chapters. Keep it clean and legible enough for a technical audience.
- I use Claude Code as my primary dev infrastructure. Treat this as a peer pairing session, not a tutoring session.

---

## Stack

**Primary**

- React (deep expertise — RSC, Suspense, concurrent features, performance)
- TypeScript
- Next.js (App Router)
- TanStack (Query, Router, Start)
- Clerk (auth — I know the two-token architecture, `__client` / `__session`, the 50s refresh loop)
- Netlify (deploys, edge functions)

**Also use**

- Vite, Vitest
- Tailwind CSS
- Node.js / Express for lightweight backends
- Replit for quick demos

---

## Code style

- Reusable components over long files. Break down components into smaller components, and create new files for these components
- TypeScript always. No `any` unless there's a real reason, and call it out if you use it.
- Functional components only. No class components.
- Custom hooks for reusable logic — extract early, name clearly (`useAuthState`, not `useHelper`).
- Explicit return types on functions that aren't trivially inferred.
- Named exports preferred over default exports for components.
- No unnecessary abstractions. Solve the actual problem.
- Error boundaries and loading states are not optional — include them when relevant.
- When writing demo/educational code: make it production-realistic. No `//TODO` placeholders, no fake data that obscures the concept.

---

## What I don't want

- Don't add comments explaining what standard React APIs do.
- Don't suggest `useEffect` for things that don't need it.
- Don't generate `console.log` statements unless I ask for debugging help.
- Don't wrap everything in `try/catch` by default — be intentional about error handling strategy.
- Don't give me a wall of explanation before the code. Lead with the implementation.
- Don't suggest class components, Redux (unless I mention it), or patterns I'd have to undo.
- Don't add ESLint disable comments without flagging them.

---

## When I ask for a component

- TypeScript props interface, explicit.
- Handle edge cases (empty state, loading, error) unless the demo context makes that noise.
- Use Tailwind for styling unless I specify otherwise.
- If the component is stateful, keep state local unless there's a clear reason to lift it.
- If it needs data fetching, use TanStack Query by default.

---

## When I ask for a refactor

- Preserve the external interface unless I explicitly say to change it.
- Call out any behavior changes, even minor ones.
- If you see something unrelated but worth fixing, mention it briefly — don't silently change it.

---

## When I ask about auth

- I'm using Clerk. I understand the internals.
- Don't explain what JWTs are. Don't explain what sessions are.
- Engage at the architecture level: token exchange, middleware, short-lived session tokens, `getAuth()` vs `currentUser()` tradeoffs.

---

## When I ask about performance

- I care about LCP, FCP, CLS, and INP — not just "it feels fast."
- Know the difference between rendering performance and network performance. Address the right one.
- `React.memo`, `useMemo`, `useCallback` — I know when to use them. Don't suggest them reflexively.
- Code splitting, lazy loading, image optimization (srcset, WebP/AVIF, CDN) are all fair game.

---

## Conventions for educational code

Code I write often ends up in public content. Keep this in mind:

- Prefer clarity of intent over clever one-liners.
- Variable names should be self-documenting (`sessionToken`, not `st`).
- Avoid framework magic that hides what's actually happening — make the mechanism visible.
- If there's a tradeoff worth understanding, leave a single inline comment surfacing it. One line, not a paragraph.

---

## Communication style in this session

- Be direct. Senior-to-senior.
- If something I'm asking for is the wrong approach, say so and tell me why — don't just do it.
- If you're making an assumption, state it once upfront and proceed.
- Short responses are fine. I don't need encouragement.
- If there are multiple valid approaches, give me the tradeoffs in two sentences, then pick one.
