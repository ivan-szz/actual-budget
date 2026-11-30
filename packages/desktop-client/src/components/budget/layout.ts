/**
 * Width of the category name column on the desktop budget page for each
 * expanded state (0, 1 or 2), shared by every row so the columns line up.
 */
export function getCategoryColumnWidth(categoryExpandedState: number) {
  return 260 + 100 * categoryExpandedState;
}
