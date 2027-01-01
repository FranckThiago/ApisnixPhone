import { useCallback, useEffect, useMemo, useState } from 'react';
import { hideAnnouncement, loadAnnouncements, localSeenStore, takeUnseen, type Announcement, type AnnouncementsSource } from '../../announcements/client';

/**
 * The announcements to show on the main screen, read once when the workspace opens. Each one shows only at the
 * first connection in this browser (Franck's choice, 1 January 2027): it is remembered as soon as it is shown,
 * stays until hidden or the page closes, and comes back only once APISNIX edits it. Alerts always show.
 */
export function useAnnouncements(source: AnnouncementsSource) {
  const [items, setItems] = useState<Announcement[]>([]);
  // Also kept in memory, so hiding works for the session even where the browser refuses to store it.
  const [hidden, setHidden] = useState<Record<string, string>>({});
  const storage = useMemo(() => localSeenStore(), []);
  useEffect(() => loadAnnouncements(source, list => setItems(takeUnseen(list, storage))), [source, storage]);
  const visible = useMemo(() => items.filter(item => hidden[item.id] !== item.updatedAt), [items, hidden]);
  const hide = useCallback((item: Announcement) => {
    hideAnnouncement(item, storage);
    setHidden(current => ({ ...current, [item.id]: item.updatedAt }));
  }, [storage]);
  return { visible, hide };
}
