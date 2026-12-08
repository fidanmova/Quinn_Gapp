/** Joins class names, skipping falsy values. (No conflict merging — don't pass competing utilities.) */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}
