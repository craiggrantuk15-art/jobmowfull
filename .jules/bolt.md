## 2024-05-18 - Calendar Iteration Bottlenecks

**Learning:** When displaying data in calendar or schedule views (like `Jobs.tsx` and `Schedule.tsx`), running array `.filter()` loops recursively inside the rendering loop for each day (e.g., `jobs.filter(...)` inside a 31-day loop) creates an $O(N \times M)$ bottleneck, where N is the number of jobs and M is the number of days.
**Action:** Always pre-index such collections into HashMaps (`Map`) using `useMemo` outside the render loop, reducing lookup complexity to $O(1)$ and overall execution time to $O(N)$.

## 2024-05-18 - Type-Safe Pre-Indexing
**Learning:** When pre-indexing data into HashMaps (e.g., `new Map()`) to optimize array lookups, always explicitly declare the generic types (e.g., `new Map<string, Job[]>()`). Omitting types can cause TypeScript compilation checks (like `pnpm build` or `tsc --noEmit`) to fail when performing operations like `.push()` on the map's retrieved values.
**Action:** When creating new Maps in TypeScript environments, specify the key and value types immediately.
