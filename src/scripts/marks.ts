// Reviewer marks stamped on each product card. Shared by the server-rendered drawer and the client controller.
// The SVG strings are constants (no visitor data), so inserting them as markup is safe.

export type Label = 'Exact' | 'Substitute' | 'Complement' | 'Irrelevant';

const svg = (path: string): string =>
  `<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false"><path d="${path}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

export const MARKS: Record<Label, { svg: string; text: string; cls: string }> = {
  Exact: { svg: svg('M2.5 8.5l3.5 3.5 7.5-8'), text: 'exact match', cls: 'is-exact' },
  Substitute: { svg: svg('M3 6.2c2-1.6 3.6 1.6 5 0s3-1.6 5 0M3 10.6c2-1.6 3.6 1.6 5 0s3-1.6 5 0'), text: 'substitute', cls: 'is-sub' },
  Complement: { svg: svg('M8 3v10M3 8h10'), text: 'goes with it', cls: 'is-comp' },
  Irrelevant: { svg: svg('M3.5 3.5l9 9M12.5 3.5l-9 9'), text: 'wrong product', cls: 'is-wrong' },
};
