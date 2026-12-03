# TASKS.md: our plan

## Handoff note

- Done: nothing yet
- Next: Part 1
- Known problem: none yet

## Parts

- [ ] **Part 1: Main view with sample data.** The app opens with a fast, simple, dependable layout and shows Dinakar's sample data (dirty clothes like daily T-shirts, jeans, and socks, a Wednesday evening wash slot, and an overnight drying batch at 14 hours on terrace). Checks: none yet.
- [ ] **Part 2: Dirty-clothes counter and 7-item warning.** Tap Add to log dirty clothes, save the count, keep no warning at 1 to 6 items, and show the pile warning starting at 7 items. Checks: 1, 2.
- [ ] **Part 3: Weekday wash planner.** Pick a quiet non-weekend wash slot (such as Wednesday evening) and save it so it stays selected when reopened. Checks: 3.
- [ ] **Part 4: Terrace drying tracker.** Start a terrace drying batch showing elapsed drying time in hours (starting at 0 hours), and mark a drying batch collected to reset the dirty-clothes counter to zero and save. Checks: 4.
- [ ] **Part 5: Edge cases.** Handle empty input taps, zero count input, letters like `abc` in the number box, and large counts like 100 items cleanly. Checks: 5, 6, 7, 8.
