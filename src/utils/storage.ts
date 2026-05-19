const HIGH_SCORE_KEY = "cla:highScore";
const RUNS_KEY = "cla:runs";

export function loadHighScore(): number {
  try {
    const raw = localStorage.getItem(HIGH_SCORE_KEY);
    if (!raw) return 0;
    const parsed = Number.parseInt(raw, 10);
    return Number.isFinite(parsed) ? parsed : 0;
  } catch {
    return 0;
  }
}

export function saveHighScore(score: number): void {
  try {
    const current = loadHighScore();
    if (score > current) {
      localStorage.setItem(HIGH_SCORE_KEY, String(score));
    }
  } catch {
    /* ignore */
  }
}

export function incrementRuns(): number {
  try {
    const current = Number.parseInt(localStorage.getItem(RUNS_KEY) ?? "0", 10);
    const next = (Number.isFinite(current) ? current : 0) + 1;
    localStorage.setItem(RUNS_KEY, String(next));
    return next;
  } catch {
    return 0;
  }
}

export function loadRuns(): number {
  try {
    const raw = localStorage.getItem(RUNS_KEY);
    if (!raw) return 0;
    const parsed = Number.parseInt(raw, 10);
    return Number.isFinite(parsed) ? parsed : 0;
  } catch {
    return 0;
  }
}
