# 💜 Expense Tracker

A dark-themed expense tracker built with vanilla HTML, CSS, and JavaScript.

Inspired by a standard company expense report format (employee info + itemized expense table), reworked into an interactive dark-mode web app.

## Features

### ✅ Done
- Employee info section (Name, Employee ID, Department)
- Live summary card for Total Expenses
- Log expense entries with description, amount, date, category, and currency
- Category tags (Travel, Food, Accommodation, Other) with color-coded dots
- USD / PKR currency support
- Fully responsive dark UI with subtle animated background and floating doodles
- Add new entries as rows in the table
- Delete entries via a per-row delete button, with totals updating correctly
- Calculate and update live total for Total Expenses (with floating-point rounding fix)
- Fixed duplicate ID bug on employee section (accessibility fix)

### 🚧 Planned
- Persist data using `localStorage` (currently resets on page refresh)
- Empty-state row when there are no expenses yet
- Edit an existing entry
- Category breakdown / percentage insights
- Filter/search the expense table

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

🚧 **In progress.** UI, styling, form submission, table rows, live total, and delete functionality are all working. Next up: persisting data with `localStorage`.

## A note on how this was built

This is a learning project — I'm building it step by step, committing something small every day to improve my skills in HTML, CSS, and JavaScript.