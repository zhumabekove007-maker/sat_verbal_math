# Connecting Google Sheets (about 5 minutes)

## 1. Create the Sheet and the script
1. Create a new Google Sheet, for example "SAT Results".
2. Menu **Extensions → Apps Script**.
3. Delete everything in `Code.gs` and paste in the contents of `apps-script/Code.gs`. Save (Ctrl+S).
4. In the function dropdown at the top, choose **setup** and click **Run**. Google will ask for permission; allow it.
   This creates three tabs: **Verbal**, **Math** and **Words**.

## 2. Publish it as a web app
1. **Deploy → New deployment** → gear icon → **Web app**.
2. **Execute as:** *Me*. **Who has access:** *Anyone*. This is required so students can send results without signing in to Google.
3. Click **Deploy** and copy the **Web app URL** (it ends in `/exec`).

## 3. Paste the URL into the site
At the top of `sat-store.js`:
```js
var SHEETS_URL = 'https://script.google.com/macros/s/XXXX/exec';
```
Commit the change to GitHub Pages. That's it.

## Good to know
- **Teacher View**: the "🔒 Teacher view" link at the bottom of any page, or `teacher.html`. The PIN is `sybau`. It's stored in `Code.gs` (`const PIN`); to change it, edit it there and redeploy.
- **If you edit `Code.gs` later**: Deploy → Manage deployments → ✏️ → Version: *New version* → Deploy. The URL stays the same.
- **Where results go**: Verbal mocks and the Grammar test → **Verbal**; Math mock and HW → **Math**; word quizzes → **Words**.
- **One attempt = one row.** Resending the same attempt overwrites its row, so there are no duplicates.
- **No internet**: the result waits on the student's device and is sent automatically the next time they open the site.
- **Results from before the Sheet was connected**: they sit in a queue and go out as soon as the URL is filled in. Older attempts that predate this update can be sent with the "Send to teacher" button on the attempt's results screen.
- The **"Details (JSON)"** column holds per-question data for Teacher View. Don't edit it by hand.
