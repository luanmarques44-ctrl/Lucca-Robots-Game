---
name: Robos do Lucca pre-existing TypeScript errors
description: Two TS errors exist in App.tsx that are not from our changes; safe to ignore.
---

**The rule:** These errors exist in the original code and should not block feature work.

**Errors:**
1. `src/App.tsx line ~388`: `Property 'headY' does not exist` on BOSSES array type — headY is accessed dynamically but not declared in the type.
2. `src/App.tsx line ~511`: `Argument of type 'string | number' is not assignable to 'number'` — mission target type is mixed in the MISSIONS constant.

**Why:** The BOSSES and MISSIONS constants use object literals with slightly inconsistent types, and the code casts/accesses properties not declared in the inferred type. Fixing requires typing those constants explicitly.

**How to apply:** When running `pnpm run typecheck`, expect exactly 5 errors on lines ~388 and ~511. If more errors appear, those are new and should be fixed.
