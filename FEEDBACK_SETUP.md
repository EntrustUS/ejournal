# Feedback Collection System — Setup & Deployment Guide

This project includes a complete, free Feedback Collection System powered by:
- **Frontend:** React + TypeScript + Tailwind CSS (`src/components/FeedbackSection.tsx`)
- **Backend:** Google Apps Script Web App (`backend/google-apps-script/Code.gs`)
- **Database:** Google Sheets (`Feedback` sheet)

---

## 1. Create a Google Spreadsheet

1. Go to [Google Sheets](https://sheets.google.com) and sign in with your Google account.
2. Click **Blank spreadsheet** to create a new spreadsheet.
3. Give it a name, such as **ePaper Journal Feedback**.
4. You do **not** need to create the `Feedback` tab or column headers manually—the Apps Script backend creates and formats them automatically on the first submission.

---

## 2. Copy the Spreadsheet ID

Look at the URL of your newly created Google Spreadsheet:

```text
https://docs.google.com/spreadsheets/d/SPREADSHEET_ID_HERE/edit#gid=0
```

Copy the string between `/d/` and `/edit`. That is your **Spreadsheet ID**.

---

## 3. Open Google Apps Script

1. In your Google Spreadsheet, click **Extensions** → **Apps Script** in the top menu.
2. A new Apps Script project opens with a default `Code.gs` file.
3. Delete any placeholder code in `Code.gs`.
4. Open `backend/google-apps-script/Code.gs` from this repository and paste its entire contents into the Apps Script editor.

---

## 4. Configure the Spreadsheet ID

At the top of `Code.gs`, replace `'YOUR_GOOGLE_SPREADSHEET_ID'` with your actual Spreadsheet ID:

```javascript
var SPREADSHEET_ID = 'your-actual-spreadsheet-id';
```

*(Optional)* Instead of hardcoding it in `Code.gs`, you can set a Script Property named `SPREADSHEET_ID` under **Project Settings** → **Script Properties**.

Click **Save** (or press `Ctrl+S` / `Cmd+S`).

---

## 5. Deploy the Script as a Web App

1. In the Apps Script editor, click **Deploy** → **New deployment**.
2. Click the gear icon next to **Select type** and choose **Web app**.
3. Fill in the deployment settings:
   - **Description:** `ePaper Journal Feedback API v1`
   - **Execute as:** **Me** (your Google account)
   - **Who has access:** **Anyone**
4. Click **Deploy**.
5. Google will ask you to authorize the script to access your Google Sheets:
   - Click **Authorize access**, choose your Google account, and approve the permissions.
   - If you see an *"App isn't verified"* warning (normal for personal scripts), click **Advanced** → **Go to [Project Name] (unsafe)** → **Allow**.

---

## 6. Copy the Web App URL

After deployment completes, copy the **Web app URL** shown in the dialog. It looks like:

```text
https://script.google.com/macros/s/AKfycb.../exec
```

> **Tip:** You can open this URL in your browser to verify it is live. It should return a JSON health-check response:
> `{"ok":true,"service":"ePaper Journal Feedback API","timestamp":"..."}`

---

## 7. Configure the Endpoint URL in Your Project

1. In the project root, create a `.env.local` file (or edit `.env`) and add:

```env
VITE_FEEDBACK_API_URL="https://script.google.com/macros/s/AKfycb.../exec"
```

2. This value is read centrally in `src/config/feedbackConfig.ts` and used by `src/services/feedbackApi.ts`.
3. Restart your Vite dev server (`npm run dev`) so the new environment variable is picked up.

---

## 8. Test & Verify

1. Start the app locally:
   ```bash
   npm run dev
   ```
2. Scroll to the **Share Your Feedback** section (`#feedback`).
3. **Test validation:** Click **Submit Feedback** with empty fields or an invalid email—inline validation errors should appear without sending a request.
4. **Test valid submission:** Fill in Full Name, Email Address, Category, Rating (1–5 stars), and Feedback Message, then click **Submit Feedback**.
   - The button shows a loading state (`Submitting...`) and prevents duplicate clicks.
   - On success, a confirmation banner appears and the form resets.
5. **Verify in Google Sheets:** Open your Google Spreadsheet. A **Feedback** tab will be created with a formatted, frozen header row (`Timestamp`, `Full Name`, `Email`, `Category`, `Rating`, `Feedback Message`) and your submission appended as a new row.
6. **Test multiple submissions:** Submit another entry and confirm it appends as a separate row without overwriting previous entries.
