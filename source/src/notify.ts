import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { Settings } from './store';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true, shouldShowList: true, shouldPlaySound: true, shouldSetBadge: false,
  }),
});

const LINES = [
  'Have a great day at work!',
  'Make it a good one. You got this!',
  'Go have fun at work today!',
  'Let\'s make today count.',
  'Another day, another shift. Enjoy it!',
];

// Israeli work week: Sunday to Thursday. Expo weekday: 1 = Sunday.
export async function scheduleMorning(s: Settings): Promise<boolean> {
  // Web apps can't schedule local notifications; on iPhone the morning message is a Reminders item.
  if (Platform.OS === 'web') return false;
  await Notifications.cancelAllScheduledNotificationsAsync();
  if (!s.remind) return true;
  const perm = await Notifications.requestPermissionsAsync();
  if (!perm.granted) return false;
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('morning', {
      name: 'Morning reminder', importance: Notifications.AndroidImportance.DEFAULT,
    });
  }
  for (let weekday = 1; weekday <= 5; weekday++) {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: `Good morning, ${s.name || 'there'}!`,
        body: `${LINES[(weekday - 1) % LINES.length]} Tap the button when you swipe your card.`,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
        weekday, hour: s.hour, minute: s.minute,
      },
    });
  }
  return true;
}
