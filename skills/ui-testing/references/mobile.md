# Mobile apps

**Read when** you test a native or hybrid app. The app is interrupted, moves, and lives for years on old versions.

| Area | Try |
|---|---|
| **Interrupted** | call, notification, lock, switch apps and return after 10 minutes, killed in the background half-way through a form |
| **Network** | none, lost mid-request, Wi-Fi to mobile, captive portal, slow and lossy |
| **Permissions** | refuse, allow once, revoke in settings while running |
| **Install** | fresh; **update from each version still in use, with data**; reinstall; low storage |
| **Old app, new server** | users do not update: run the last supported app against today's backend |
| **Device** | small screen, large text, dark mode, landscape, fold, notch, low memory, battery saver |
| **Entry** | deep link when logged out, push notification when closed, share sheet |
| **Input** | keyboard covers the button, autocorrect, dictation, screen reader gestures |
| **Time** | user changes the clock or the zone |

## Where to test

1. Logic: unit tests without a device.
2. Screens: component or snapshot tests on an emulator.
3. Journeys: a handful with Appium, Espresso, XCUITest or Maestro.
4. Real devices: choose five or so from your own usage data: the most common, the oldest supported, the smallest, the slowest.

Find elements by visible text or accessible label. For a stable id use `accessibilityIdentifier` on iOS and `resource-id` (or Compose
`testTag` exposed as one) on Android. Never put test ids in `content-desc`: the screen reader reads them aloud.

You cannot recall a release. Plan a staged rollout, a kill switch on the server, and a forced-update path, and test those
*before* you need them.

**Deeper:** `states-and-forms.md`, `../../release-evidence/SKILL.md`, `../../../wiki/ui.md`.
