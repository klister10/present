# App Review Notes — Present

## What the app does

Present helps parents stay engaged with their baby while on their phone. The user taps "I'm with my baby" to start a 30-minute session. The app then schedules local iOS notifications every 2 minutes with specific, brief prompts to interact with their baby (e.g. "Look your baby in the eyes and wait — see if they start something").

The session ends automatically after 30 minutes, or the user can end it early by tapping the main button again or using the "End session" action on a notification.

## Technical notes

- All notifications are **local notifications only** — no push notification server is involved.
- The app requires notification permission to deliver in-session prompts.
- No data is collected. The app has no backend, no analytics, and no account system.
- `ITSAppUsesNonExemptEncryption: false` is set in the Info.plist (no export compliance required).

## Sign-in

No sign-in required. There are no accounts.

## Demo instructions

1. Launch the app.
2. Tap the large circular button ("I'm with my baby") to start a session.
3. Wait 2 minutes to receive the first notification prompt (or use a test device and reduce the interval in source for review purposes — note: the submitted build uses 2-minute intervals).
4. The button changes to "End session" while active. Tap it to end early, or wait 30 minutes.

## Contact

littlelarklabs@gmail.com
