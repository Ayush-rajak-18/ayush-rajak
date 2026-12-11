# Ayush Rajak — Developer Portfolio

A multi-page React portfolio built with Vite, React Router, Framer Motion and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

## Personalize before publishing

Edit `src/data.js`:
- Add your verified LinkedIn, LeetCode and GeeksforGeeks URLs.
- Add a public email address and hosted resume PDF.
- Add your UPI ID only if you want to enable UPI intent payments.
- Confirm the Driver Drowsiness repository URL and implementation details.

## Included pages

- `/` Home
- `/projects` Projects
- `/projects/:slug` Project details with live iframe preview when available
- `/coding` Coding profiles (does not fabricate scores)
- `/about` About, skills and resume
- `/contact` Contact and social links
- `/tea` Tea for Me with optional UPI intent

## Notes

- The PlantCare AI live URL is embedded in its detail page. Some websites block iframe embedding; the external link remains available.
- UPI intent opens a payment app for the user to review. This site does not verify or claim successful payment. For verified payments, integrate a payment provider such as Razorpay or Cashfree.
- Profile statistics are intentionally not hard-coded. Add a trusted API integration only after confirming the exact account handles and data source.
- GitHub project links and summaries should be checked against the latest source before public launch.
