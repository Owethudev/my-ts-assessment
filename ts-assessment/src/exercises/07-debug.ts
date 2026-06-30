/* ============================================================
 * EXERCISE 7 — Debug the Types (no scaffolding)
 * ============================================================
 *
 * This file leans on `any` and loose typing to silence the compiler.
 * Remove every `any`, give precise types, and fix the real bugs the
 * proper types reveal. Behaviour in each comment must still hold.
 *
 * Rules: zero `any`/`as any`/`@ts-ignore` when done. `npm run
 * typecheck` must pass. Do NOT change tsconfig.json.
 * ============================================================ */

// BUG: maps a student name (string) to their final mark (number).
export function buildReport(
  names: string[],
  marks: number[]
): Record<string, number> {
  const report: Record<string, number> = {};

  for (let i = 0; i < names.length; i++) {
    report[names[i]] = marks[i];
  }

  return report;
}

// BUG: should return only PASSING marks. Pass is >= 50.
export function passingMarks(marks: number[]): number[] {
  return marks.filter((m) => m >= 50);
}

// BUG: untyped `student` hides the typo `naem`. Type it so the
// compiler flags the typo, then fix it.
export function describe(student: { name: string; mark: number }): string {
  return `${student.name} scored ${student.mark}`;
}

// BUG: highest mark logic + empty array case
export function highest(marks: number[]): number {
  if (marks.length === 0) return 0;

  let max = marks[0];
  for (const m of marks) {
    if (m > max) max = m;
  }
  return max;
}

// BUG: lookup must distinguish missing key vs 0 value
export function lookup(
  sheet: Record<string, number>,
  code: string
): number | null {
  if (!(code in sheet)) return null;
  return sheet[code];
}