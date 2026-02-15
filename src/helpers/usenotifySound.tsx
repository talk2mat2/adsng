import { useEffect } from 'react';
import { addBeepedId, getBeepedIds } from './beeptracker';
import { playBeep } from './plksysound';

export const useNotificationBeep = (notifications: any) => {
  useEffect(() => {
    const checkBeep = async () => {
      const beepedIds = await getBeepedIds();

      // unread notifications
      const unread = notifications.filter((n: any) => !n.read_at);

      // unread that have not beeped yet
      const newUnread = unread.filter((n:any) => !beepedIds.includes(n.id));

      if (newUnread.length > 0) {
        playBeep();

        // mark them as beeped
        for (const item of newUnread) {
          await addBeepedId(item.id);
        }
      }
    };

    if (notifications.length > 0) {
      checkBeep();
    }
  }, [notifications]);
};
