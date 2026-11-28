import { isPlaceholder } from '@/lib/placeholder';

/** "11 Aug 2025" from an ISO date; null while the date is still a placeholder. */
export const formatDate = (iso: string) =>
  isPlaceholder(iso) || Number.isNaN(Date.parse(iso))
    ? null
    : new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
