# Swara Games
- `index.html`: Swara Garden game (screen and game rules)
- `core.js`: shared engine (`SG`): ragas, shruti, tones, tanpura, mic, pitch detection, saved progress
- `lessons.js`: `LESSONS[type][exercise][line]` as swara strings (S R G M P D N, T = upper Sa, "," = longer)

## New game
Copy `index.html` to e.g. `quiz.html`, keep the two script tags, and build a new screen using `SG` and `LESSONS`.
All games on the same address share names; give each game its own entry under `all[name]`.

## Limits
Names are not password-protected logins. Progress stays in one browser on one device (use Back up / Restore).
The game checks pitch and roughly how long it is held, not tala or gamaka.
