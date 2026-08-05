# 💜 Expense Tracker

A dark-themed expense & income tracker built with vanilla HTML, CSS, and JavaScript.

Inspired by a standard company expense report format (employee info + itemized expense table with category subtotals), reworked into an interactive dark-mode web app.

## Features

### ✅ Done
- Employee info section (Name, Employee ID, Department)
- Live summary cards for Total Income, Total Expenses, and Balance
- Log income/expense entries with description, amount, date, category, and currency
- Category tags (Travel, Food, Accommodation, Other) with color-coded dots
- USD / PKR currency support
- Fully responsive dark UI with subtle animated background and floating doodles
- Form submit handler (prevents page reload, ready for logic to build on)
- Read form input values on submit
- Add new entries as rows in the table
- Calculate and update live totals for Total Income, Total Expenses, and Balance (with floating-point rounding fix)
- Fixed duplicate ID bug on employee section (accessibility fix)

### 🚧 Planned
- Delete button per row
- Persist data using `localStorage`
- Category breakdown / percentage insights

## Tech Stack

- HTML5
- CSS3 (Flexbox, custom properties, keyframe animations)
- Vanilla JavaScript — no frameworks, no build tools

## Getting Started

```bash
git clone https://github.com/savairaameer0-dot/Expense-Tracker.git
```

Open `index.html` in your browser. No install, no build step.

## Status

🚧 **In progress.** UI, styling, form submission, table rows, and live stat card totals are all working. Next up: delete buttons and persisting data with `localStorage`.

## A note on how this was built

This is a learning project — I'm building it step by step, committing something small every day to improve my skills in HTML, CSS, and JavaScript.