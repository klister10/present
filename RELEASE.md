# Present — Release Checklist

Steps to get Present onto TestFlight and the App Store. Claude can run the EAS commands; steps marked **[YOU]** need your Apple ID / 2FA.

---

## Before building

- [ ] **Enable GitHub Pages [YOU]** — github.com/klister10/present → Settings → Pages → branch: `main`, folder: `/docs` → Save. Confirm these URLs are live before submitting:
  - https://klister10.github.io/present/
  - https://klister10.github.io/present/privacy.html
  - https://klister10.github.io/present/support.html

---

## Build & submit

- [ ] **Run production build [YOU]**
  ```bash
  cd ~/Documents/Work/personal_projects/project_repos.nosync/present-mode
  eas build --platform ios --profile production
  ```
  Say yes to creating certs, provisioning profile, and registering `com.kathleenlister.present`.

- [ ] **Create App Store Connect record [YOU]** — appstoreconnect.apple.com → + → New App → iOS, name "Present: Be With Your Baby", bundle ID `com.kathleenlister.present`, SKU `present-1`, Full Access.
  *(Do this after the build finishes registering the bundle ID.)*

- [ ] **Submit to TestFlight [YOU]**
  ```bash
  cd ~/Documents/Work/personal_projects/project_repos.nosync/present-mode
  eas submit --platform ios --latest
  ```
  Say yes to creating an ASC API key. Processing takes 10–30 min.

- [ ] **Test on device via TestFlight [YOU]** — start a session, background the app, wait 2 min for first prompt. Test haptic buzz, End session from notification action, button tap to end.

- [ ] **Push metadata**
  ```bash
  cd ~/Documents/Work/personal_projects/project_repos.nosync/present-mode
  eas metadata:push --non-interactive
  ```

---

## App Store Connect listing

Go to appstoreconnect.apple.com and open the Present version page. The "Add for Review" button will list whatever is still missing.

- [ ] **Attach the build [YOU]** — Version page → Build → **+** → select newest processed build → Save.

- [ ] **App Review Information [YOU]** — name, email, phone. Paste `store/REVIEW_NOTES.md` into Notes. Sign-in required: No. Release: Manually release this version.

- [ ] **Age Rating [YOU]** — App Information → Age Rating → Edit → everything None/No → Done → Save.

- [ ] **App Privacy — two saves [YOU]** — App Privacy (sidebar) → Get Started → "No, we do not collect data from this app" → **Save**. Then click **Publish** and confirm the second dialog. *Saving alone is not enough.*

- [ ] **Content Rights [YOU]** — App Information → Content Rights → "No, it does not contain, show, or access third-party content" → Save.

- [ ] **Pricing — set Free explicitly [YOU]** — Pricing and Availability → Price → **$0.00 (Free)** → confirm → Save. Leaving it blank does NOT default to Free.

- [ ] **Availability / countries [YOU]** — Pricing and Availability → Availability → choose countries → Save. If skipped, "Release This Version" does nothing after approval.

---

## Submit for review

- [ ] **Add for Review → Submit [YOU]** — Version page → Add for Review → Submit for Review. Review takes ~1–2 days.

- [ ] **Release after approval [YOU]** — App Store Connect → app → version → Release This Version.

---

## Reference

- Bundle ID: `com.kathleenlister.present`
- EAS project ID: `8ce1fe3d-4ea5-402f-9d93-d02a2b0db1f8`
- Support email: littlelarklabs@gmail.com
- Pages site: https://klister10.github.io/present/
