# Present — Release Checklist

Steps to get Present onto TestFlight and the App Store. Claude can run the EAS commands; steps marked **YOU** need your Apple ID / 2FA.

---

## Step 1 — Enable GitHub Pages for the support & privacy URLs

1. Go to https://github.com/klister10/present/settings/pages
2. Source: **Deploy from a branch** → branch: `main`, folder: `/docs` → Save.
3. After ~1 min, confirm these URLs are live:
   - https://klister10.github.io/present/
   - https://klister10.github.io/present/privacy.html
   - https://klister10.github.io/present/support.html

The privacy and support URLs must be publicly reachable before App Review will approve the app.

---

## Step 2 — Run the production build **[YOU]**

From the `present-mode/` folder:

```bash
eas build --platform ios --profile production
```

- EAS will ask for your Apple ID and password → enter them.
- It will ask to create certificates and a provisioning profile → say **yes**.
- It will ask to register the bundle ID `com.kathleenlister.present` → say **yes**.
- Build takes ~5 minutes in the cloud. You'll get an email when it's done.

---

## Step 3 — Create the App Store Connect record **[YOU]**

1. Go to https://appstoreconnect.apple.com/apps and click **+** → New App.
2. Fill in:
   - **Platform:** iOS
   - **Name:** Present: Be With Your Baby  *(if taken, try "Present: Baby Presence")*
   - **Primary language:** English (U.S.)
   - **Bundle ID:** `com.kathleenlister.present` (select from the dropdown — it appears after the build registers it)
   - **SKU:** `present-1`
   - **User access:** Full Access
3. Click **Create**.

---

## Step 4 — Submit to TestFlight **[YOU]**

Once the build from Step 2 finishes:

```bash
eas submit --platform ios --latest
```

- If EAS asks to create an App Store Connect API key → say **yes**.
- Processing takes 10–30 minutes. You'll get an email when it's in TestFlight.

---

## Step 5 — Install via TestFlight and test **[YOU]**

Open TestFlight on your iPhone, find Present, install it, and test:
- Start a session, background the app, wait 2 minutes for the first prompt.
- Verify the haptic buzz on notification arrival.
- Test "End session" from the notification action.
- Test tapping the button again to end the session.

---

## Step 6 — Push metadata

After TestFlight looks good:

```bash
cd present-mode
eas metadata:push --non-interactive
```

This uploads the description, keywords, and URLs from `store.config.json`.

---

## Step 7 — Complete the App Store Connect listing **[YOU]**

Go to https://appstoreconnect.apple.com and open the Present version page.

Work through each item — the "Add for Review" button will list whatever is missing:

**1. Attach the build**
Version page → Build → **+** → select the latest processed build → Save.

**2. App Review Information**
- Review contact name, email, phone
- Paste the contents of `store/REVIEW_NOTES.md` into the Notes field
- Sign-in required: **No**
- Version release: **Manually release this version**

**3. Age Rating**
App Information → Age Rating → Edit:
- Everything: **None / No**
- Click Done → Save.

**4. App Privacy** *(two saves required)*
App Privacy (left sidebar) → Get Started → "No, we do not collect data from this app" → **Save**.
Then click **Publish** on the page and confirm in the second dialog.
*(Saving alone is not enough — you must also click Publish.)*

**5. Content Rights**
App Information → Content Rights → "No, it does not contain, show, or access third-party content" → Save.

**6. Pricing**
Pricing and Availability → Price → select **$0.00 (Free)** → confirm → Save.

**7. App Availability (do before submitting)**
Pricing and Availability → Availability → select all countries (or at least the ones you want) → Save.
*(If you skip this, the app will be approved but "Release This Version" will do nothing.)*

---

## Step 8 — Add for Review → Submit **[YOU]**

Once every item above shows a saved/confirmed state:
- Version page → **Add for Review** → **Submit for Review**
- Select **Manually release this version**

Review takes ~1–2 days. You'll get an email when it's approved.

---

## After approval

Approve the release manually:
App Store Connect → App → Version → **Release This Version**

---

## Notes

- Bundle ID: `com.kathleenlister.present`
- EAS project ID: `8ce1fe3d-4ea5-402f-9d93-d02a2b0db1f8`
- Support email: littlelarklabs@gmail.com
- Pages site: https://klister10.github.io/present/
