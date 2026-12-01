# Master thesis — confidence score study app

Study app for a within-subjects experiment on how a numeric AI confidence score
(agreement between five AI models) affects trust, reliance and trust calibration on
correct and incorrect AI answers.

## Before real data collection

- `study-config.js` → `beta: false` (the **BETA SWITCH**, near the top of `STUDY`). With `beta: true`
  everyone sees the researcher view; keep it `false` for participants. Open the researcher view with `?debug=1`.
- Move the old `data/` folder away (earlier test files have different CSV columns and use numbers P001–P021).
- Run `python check_questions.py` → it must end with `ALL CHECKS PASSED`.
- Update `estimatedMinutes` in `study-config.js` after the pilot.

## Run a session

```
cd "C:\Users\beren\OneDrive\Documents\GitHub\Master-thesis"
python server.py --open
```

This opens http://localhost:8000. 

The first screen: 

1. **Participant number**: the same as in Qualtrics. Leave empty to get the next free number (P001, P002, …).
2. **Order** (Order 1–4; stored as 1–4 in the `order` column). The screen only shows the order number, not which part has the confidence score,
   so a participant who sees the screen learns nothing about the design. What each order means:

   | Order | First block | Second block |
   |---|---|---|
   | Order 1 | Base, set A | Conf, set B |
   | Order 2 | Base, set B | Conf, set A |
   | Order 3 | Conf, set A | Base, set B |
   | Order 4 | Conf, set B | Base, set A |

   Base = without confidence score, Conf = with confidence score.
3. **Start**: *New participant* (start at Part 1) or *Resume* (see below).

If you start a new participant with a number that already exists, the app does not start: it shows
what is stored for that number and asks you to resume or use another number (there is a button to
start anyway; the server console then prints a warning).

Researcher URL options:

| Option | Effect |
|---|---|
| `?pid=P012` | pre-fill the participant number |
| `?order=2` | pre-select Order 2 |
| `?debug=1` | researcher view: live event log, measures, "skip to the end of this part" |

## Study flow

Demographic information & GAAIS → Researcher setup → instructions Part 1 → block 1 (15 questions) → break (the participant fills in the
first Jian qualtrics, then clicks "Continue to Part 2" and confirms in a small dialog) → instructions
Part 2 → block 2 (15 questions) →  Jian questionnaire. Within a block the questions are shown in a
FIXED order, The order shown is stored as `trial_plan`. (`randomizeOrder: true` in `study-config.js` would give a random order per participant.) **don't do this!!

Per question the participant clicks **Accept** (the answer is correct) or **Decline** (it is wrong). 

Consent, debrief and the questionnaires (GAAIS-10, Jian trust scale, final questions) run in Qualtrics. match
them to the app data with the participant number. 

If I want Consent/debrief in the app , it can be switched on in`study-config.js` (`showConsent`, `showDebrief`).

## Resume after a reload or closed window

If the browser window is reloaded or closed at any point during the study (Part 1, the break or Part 2):

1. Open http://localhost:8000 again.
2. Enter the **same participant number** and choose the **same order**.
3. Choose **Resume** and click the button.

The participant continues where they were:

- Part 1 not finished: the Part 1 instructions, then only the Part 1 questions not answered yet
- Part 1 finished, Part 2 not started: the break screen
- Part 2 started: the Part 2 instructions, then only the Part 2 questions not answered yet

Questions already answered are not shown again and the numbering continues (e.g. "Question 8 of 15").
Nothing is overwritten: rows are appended to the same files, `participants.csv` gets a `resumed` row and the
events file a `session_resumed` event (its `target` says where they continued: part1, break or part2).
A wrong number or order is refused with an explanation.

## When you see an error during a session

- **Red banner "Connection to the study server lost — retrying (N unsent)"**: the page could not send data to
  `server.py`. Do NOT close or reload the page: the unsent data are still in the page and are sent
  automatically as soon as the connection works. Check that the PowerShell window with `python server.py`
  is still open and running (if not, start it again with `python server.py`). The banner disappears when
  everything is sent.
- **Red banner "Not connected to the study server — data are NOT being saved"** at the start: the server was
  not running. Start `python server.py`, reload the page and start the participant again.
- **Window closed or reloaded by accident**: start the server if needed, open http://localhost:8000 and use
  "Resume" (see above).
- **At the end the page shows "Download data backup"**: click it and keep the `.json` file; it contains all
  data of that participant.
- Note the participant number and what happened in the logbook, so it can be checked that participant's CSV files.

## Questions

`questions.js` holds the 30 questions with all 3,000 model answers). The confidence score is the share of all valid runs that give the majority answer (one Gemini run on Q08 had no Yes/No at the start; based on its content it is counted as "No"). The AI answer is correct on 20 of the 30 questions: 10 correct and 5 incorrect in each set. Q11 was replaced on 1 Dec 2026 by the eigen risico question (confidence score 66%, AI answer incorrect).

Check the file with:

```
python check_questions.py
```

It verifies the 30 questions, the set split, 20 runs per model, the `agrees` flags, every confidence score
(against the expected values in the script), `correct` vs. the ground truth, and that each shown answer
starts with the majority answer, is at most two sentences and has no hedging or markdown.

## Files

- `index.html` — the participant app (logic and layout)
- `study-config.js` — settings (incl. the beta switch), orders (Order 1–4) and all texts
- `questions.js` — the 30 questions and model answers
- `check_questions.py` — checks `questions.js`
- `server.py` — local server; writes CSVs to `data/` (ignored by git). `--data test_data` writes to another
  folder, e.g. for a test run (`test_data/` is ignored by git as well).

## Output (`data/`)

| File | Contents |
|---|---|
| `participants.csv` | pid, session_id, order, status (started / resumed / finished / withdrew), time, browser, screen size |
| `P001_events.csv` | every event with order, block, set, condition, trial, question and timing |
| `P001_trials.csv` | one row per question |

**Trials** (one row per question): pid, session_id, order, block, set, condition, trial, question_id, part,
ai_answer, ai_correct, overall_confidence (also in Base, where it was hidden), decision, appropriate (1/0),
answer_ready_ms (thinking + typing time), rt_ms (from when the full answer was visible), details_opened,
details_toggles, hover_count, hovered_models, hover_total_ms (detail and hover fields are empty in Base).

**Events**: `order_assigned`, `session_start`, `session_resumed`, `screen_shown`, `trial_plan` (question order
shown per block), `trial_shown`, `answer_shown`, `details_open` / `details_close`, `hover` (pointing at a model row),
`hover_list` (pointing at that model's list of answers), `hover_locked` (time a model was locked open by a
click), `model_click` (`value` = locked / unlocked), `decision`, `part2_confirm_shown` /
`part2_confirm_cancelled`, `pause_end` (break length in `duration_ms`), `tab_hidden` / `tab_visible`,
`stop_clicked`, `page_closed`.

Clicking a model locks it: its answer list stays open, pointing at other models does nothing, and the whole
locked time counts as hover time for that model. It unlocks by clicking the same model again, clicking
another model (the lock moves), closing the details, or answering. Only one hover runs at a time, so time is
never counted twice. A dialog or a hidden tab pauses the locked time; it goes on afterwards.

Hovers (`hover`, `hover_list` and `hover_locked`) shorter than 400 ms (`hoverThresholdMs`) are logged with
`value = short` and not counted in the trial summary; counted ones have `value = counted`. Hover time per
model per question = the sum of `duration_ms` of counted `hover` + `hover_list` + `hover_locked` events with
that `target`.

Measures this supports: AcceptRate, detail-inspection rate (details_opened), TrustCalibration =
AcceptRate(correct) − AcceptRate(incorrect), Accuracy (mean of `appropriate`), and hover time per model per question.
