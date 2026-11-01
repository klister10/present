import * as Notifications from 'expo-notifications';
import { SchedulableTriggerInputTypes } from 'expo-notifications';
import * as Device from 'expo-device';
import { getRandomPrompts } from './prompts';

export const ACTION_END_SESSION = 'END_SESSION';
export const CATEGORY_ID = 'SESSION_PROMPT';
export const SESSION_MINUTES = 30;
export const INTERVAL_MINUTES = 2;

export async function requestPermissions() {
  if (!Device.isDevice) return false;

  const { status: existing } = await Notifications.getPermissionsAsync();
  if (existing === 'granted') return true;

  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
}

export async function setupNotificationCategory() {
  await Notifications.setNotificationCategoryAsync(CATEGORY_ID, [
    {
      identifier: ACTION_END_SESSION,
      buttonTitle: 'End session',
      options: { opensAppToForeground: true },
    },
  ]);
}

export async function scheduleSessionNotifications() {
  await Notifications.cancelAllScheduledNotificationsAsync();

  const count = SESSION_MINUTES / INTERVAL_MINUTES;
  const prompts = getRandomPrompts(count);
  const ids = [];

  for (let i = 0; i < count; i++) {
    const delaySecs = (i + 1) * INTERVAL_MINUTES * 60;
    const id = await Notifications.scheduleNotificationAsync({
      content: {
        title: '👶 Still with you',
        body: prompts[i],
        categoryIdentifier: CATEGORY_ID,
        sound: true,
      },
      trigger: {
        type: SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: delaySecs,
        repeats: false,
      },
    });
    ids.push(id);
  }

  // Closing notification at session end
  await Notifications.scheduleNotificationAsync({
    content: {
      title: '✨ Session complete',
      body: '30 minutes of presence. That\'s a gift.',
      sound: true,
    },
    trigger: {
      type: SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: SESSION_MINUTES * 60 + 5,
      repeats: false,
    },
  });

  return ids;
}

export async function cancelAllNotifications() {
  await Notifications.cancelAllScheduledNotificationsAsync();
}
