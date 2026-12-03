# dryman

**One-line pitch:** A personal laundry tracker that helps Dinakar track dirty clothes and wash on quiet weekdays to avoid the weekend terrace rush and smelly clothes.

## 1. The person and the problem

**Person:** Dinakar, a hostel student who washes clothes once a week (skipping maybe once a month).

**Pain:** Every weekend, most hostellers wash clothes at the same time, leaving no terrace drying space so his clothes dry poorly and get a bad smell.

## 2. When and where they use it

In his hostel room after class, on his phone, looking at his pile of dirty clothes (and when logging or collecting clothes drying on the terrace).

## 3. Features (most important first)

1. A daily dirty-clothes counter that warns when the pile gets too big (7 items) for one drying spot.
2. A weekday wash planner for quiet non-weekend days.
3. A drying tracker to monitor how long clothes have been on the terrace (in hours).

## 4. The story of use

1. Dinakar is in his hostel room after class, looking at his dirty clothes pile.
2. He opens dryman and logs the new dirty clothes on the counter.
3. Dryman updates his count and warns him that the pile is getting big enough to wash on a quiet weekday.
4. He uses the weekday planner to pick a quiet weekday, like Wednesday evening after class.
5. After washing, he logs his hanging clothes in the drying tracker so he remembers to bring them in.
6. When he brings his dry clothes inside, he marks the batch collected and resets the counter to zero.

## 5. What the app remembers

- Current dirty-clothes count (real examples: daily T-shirts or shirts, jeans or track pants/trousers, socks and undergarments).
- Selected weekday wash slot (for example, Wednesday evening).
- Active overnight terrace drying batch and elapsed drying time in hours (for example, 14 hours on terrace).

## 6. Checks

**Check 1: Log a dirty clothes item**
- Start: Open the empty app (dirty-clothes count is 0, no pile warning).
- Do: Tap Add once to log 1 item (such as a shirt or pair of jeans).
- See: The dirty-clothes count shows 1 item logged, with no pile warning yet.

**Check 2: Pile warning triggers at 7 items**
- Start: Open the empty app and add 6 dirty items (count is 6, no pile warning shown).
- Do: Tap Add once to log 1 more dirty item (such as a pair of socks).
- See: The dirty-clothes count updates to 7 items and shows a warning that the pile is getting too big for one drying spot (suggesting a quiet weekday wash instead of waiting for the weekend rush).

**Check 3: Pick a weekday wash slot**
- Start: Open the empty app with no weekday wash slot selected.
- Do: Tap the weekday wash planner and select a quiet non-weekend day slot (for example, Wednesday evening).
- See: The app saves and displays Wednesday evening as the selected weekday wash slot.

**Check 4: Start a terrace drying batch**
- Start: Open the empty app with no active drying batch on the terrace.
- Do: Start a terrace drying batch for the clothes.
- See: An active terrace drying entry appears showing elapsed drying time in hours (starting at 0 hours).

**Check 5: Empty input tap (edge case)**
- Start: Open the empty app with the dirty-clothes count at 0 and the input box left blank.
- Do: Tap Add without typing anything into the box.
- See: The dirty-clothes count stays at 0, no blank item is added, and the app shows "Enter a clothes item or count first".

**Check 6: Zero count input (edge case)**
- Start: Open the empty app with the dirty-clothes count at 0.
- Do: Type 0 into the clothes count box and tap Add.
- See: The dirty-clothes count stays at 0, no 0-item entry is added, and the app shows "Enter at least 1 item".

**Check 7: Letters in number input (edge case)**
- Start: Open the empty app with the dirty-clothes count at 0.
- Do: Type `abc` into the clothes count box and tap Add.
- See: The dirty-clothes count stays at 0 (never `NaN`), no entry is added, and the app shows "Enter a valid number of items".

**Check 8: Large count input of 100 items (edge case)**
- Start: Open the empty app with the dirty-clothes count at 0 and no pile warning shown.
- Do: Enter 100 into the clothes count box and tap Add.
- See: The dirty-clothes count updates to 100 cleanly without clipping or overflow, and the 7-item pile warning is visible.

## 7. Edge cases

- If Dinakar leaves the input box empty and taps Add, the app ignores the tap or shows "Enter a clothes item or count first" and keeps the count unchanged.
- If Dinakar types 0 and taps Add, the app rejects 0 with "Enter at least 1 item" and leaves the count unchanged.
- If Dinakar types letters like `abc` into the number box and taps Add, the app blocks it or shows "Enter a valid number of items" and keeps the count unchanged (never `NaN`).
- If Dinakar adds 100 items, the app accepts 100, keeps the count legible without layout clipping, and shows the pile warning.

## 8. Look and feel

Fast, simple, dependable.

## 9. Not doing

- Will not sync or store data on cloud servers (saves on Dinakar's phone only, no login or remote sync).
- Will not measure drying time in days (tracks terrace drying in hours only).
- Will not trigger the pile warning below 7 items (warning stays off for 1 to 6 items and activates at 7 items).

## 10. Later

- Smart dew and rain alerts when evening humidity spikes or rain approaches while clothes are drying on the terrace.
- Hostel drying-spot occupancy view to check or share how crowded the terrace lines are.
- Multi-student or shared-rack presets for roommates or splitting clothes by fabric type (delicates, heavy jeans, towels).
- Wash-cycle and fabric notes (cold wash only, air-dry flat, bleach-free).
