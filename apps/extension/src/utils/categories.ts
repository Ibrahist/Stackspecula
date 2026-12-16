// SPDX-License-Identifier: MIT
import type { CategoryId } from '@stackspecula/fingerprints'

/**
 * Orders categories so 'tech-stack' always comes first,
 * followed by all remaining categories sorted alphabetically by display label.
 */
export function sortCategoriesForDisplay<T>(
  items: readonly T[],
  getId: (item: T) => CategoryId,
  getLabel: (id: CategoryId) => string,
): T[] {
  return [...items].sort((a, b) => {
    const idA = getId(a)
    const idB = getId(b)
    if (idA === 'tech-stack' && idB !== 'tech-stack') return -1
    if (idB === 'tech-stack' && idA !== 'tech-stack') return 1
    return getLabel(idA).localeCompare(getLabel(idB), 'en', { sensitivity: 'base' })
  })
}
