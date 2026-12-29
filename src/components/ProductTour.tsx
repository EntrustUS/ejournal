import React, { useState, type ComponentType, type CSSProperties } from 'react';
import { useTranslate } from '../i18n/useTranslate';

const PLAY_URL = 'https://play.google.com/store/apps/details?id=app.epaperjournal.mobile';
const BUDGET = 100;

const TASKS = ['Call home at six', 'Water the plants', 'Write one page'];
const MOODS = ['Calm', 'Happy', 'Grateful', 'Tired', 'Anxious', 'Hopeful'];
const PAPERS: Record<string, CSSProperties> = {
  Ruled: { background: 'repeating-linear-gradient(#FFFAF0 0 31px,#D8CBB0 31px 32px) local' },
  Dotted: { background: 'radial-gradient(#B9A984 1px,#FFFAF0 1px) 0 0/20px 20px local' },
  Plain: { background: '#FFFAF0' },
};

export const TOUR_CSS = `
.tour{max-width:1000px;margin:0 auto;padding:56px 24px 80px}
.tour h1,.tour h2,.tour h3{font-family:var(--serif);line-height:1.25;margin:0 0 12px}
.tour h1{font-size:clamp(32px,5vw,44px)}
.tour h2{font-size:30px}
.tour h3{font-size:24px}
.tour .stage{display:flex;flex-wrap:wrap;gap:40px;align-items:center;margin-top:32px}
.tour .info{flex:1 1 300px}
.tour button{font:inherit;min-height:44px;padding:8px 16px;border:1px solid var(--line);border-radius:8px;background:var(--card);color:inherit;cursor:pointer}
.tour button[aria-pressed=true],.tour button.go{background:#0E6B5E;border-color:#0E6B5E;color:#fff}
.tour button:disabled{opacity:.4;cursor:default}
.tour button:focus-visible,.tour input:focus-visible,.tour textarea:focus-visible{outline:3px solid #F08A63;outline-offset:3px}
.tour .phone{flex:0 1 320px;width:100%;margin:0 auto;height:580px;overflow:auto;padding:24px 18px;background:var(--card);border:10px solid #12231F;border-radius:36px}
:root[data-theme=dark] .tour .phone{border-color:#3A524C}
.tour .choices{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0;padding:0;border:0}
.tour .task{display:flex;gap:12px;align-items:center;min-height:44px;padding:12px 0;border-bottom:1px solid var(--line)}
.tour .task input{width:20px;height:20px;accent-color:#0E6B5E;flex:none}
.tour textarea,.tour input[type=number]{width:100%;font:inherit;border:1px solid var(--line);border-radius:8px;padding:10px;background:var(--card);color:var(--ink)}
.tour textarea{color:#12231F;line-height:32px;padding-top:0;resize:vertical}
.tour textarea::placeholder{color:#5F6B62;opacity:1}
.tour progress{width:100%;margin-bottom:12px;accent-color:#F08A63}
.tour .small{font-size:14px}
`;

interface TourState {
  done: Record<string, boolean>;
  mood: string;
  paper: string;
  note: string;
  spent: string;
  locked: boolean;
}

interface ScreenProps {
  state: TourState;
  update: (patch: Partial<TourState>) => void;
}

const START: TourState = { done: {}, mood: '', paper: 'Ruled', note: '', spent: '', locked: false };

function Choices({ label, options, value, onPick }: { label: string; options: string[]; value: string; onPick: (option: string) => void }) {
  const t = useTranslate();
  return (
    <fieldset className="choices" aria-label={label}>
      {options.map((option) => (
        <button type="button" key={option} aria-pressed={value === option} onClick={() => onPick(option)}>
          {t(option)}
        </button>
      ))}
    </fieldset>
  );
}

function PlannerScreen({ state, update }: ScreenProps) {
  const t = useTranslate();
  return (
    <>
      <h3>{t('Today')}</h3>
      {TASKS.map((task) => (
        <label className="task" key={task}>
          <input
            type="checkbox"
            checked={!!state.done[task]}
            onChange={() => update({ done: { ...state.done, [task]: !state.done[task] } })}
          />
          <span style={{ textDecoration: state.done[task] ? 'line-through' : 'none' }}>{t(task)}</span>
        </label>
      ))}
      <p role="status">
        {t('{done} of {total} done', { done: Object.values(state.done).filter(Boolean).length, total: TASKS.length })}
      </p>
    </>
  );
}

function MoodScreen({ state, update }: ScreenProps) {
  const t = useTranslate();
  return (
    <>
      <h3>{t('How do you feel?')}</h3>
      <Choices label={t('Mood')} options={MOODS} value={state.mood} onPick={(mood) => update({ mood })} />
      <p role="status">
        {state.mood ? t('Logged: {mood}. The app offers 53 moods.', { mood: t(state.mood) }) : t('Tap a mood.')}
      </p>
    </>
  );
}

function NotesScreen({ state, update }: ScreenProps) {
  const t = useTranslate();
  return (
    <>
      <h3>{t('Paper Notes')}</h3>
      <Choices label={t('Paper style')} options={Object.keys(PAPERS)} value={state.paper} onPick={(paper) => update({ paper })} />
      <textarea
        aria-label={t('Your note')}
        rows={9}
        value={state.note}
        placeholder={t('Write a line…')}
        style={PAPERS[state.paper]}
        onChange={(e) => update({ note: e.target.value })}
      />
    </>
  );
}

function BudgetScreen({ state, update }: ScreenProps) {
  const t = useTranslate();
  const spent = Math.max(0, Number(state.spent) || 0);
  const left = Math.round((BUDGET - spent) * 100) / 100;
  return (
    <>
      <h3>{t('Groceries envelope')}</h3>
      <p>{t('Sample budget: {amount}', { amount: BUDGET })}</p>
      <input
        type="number"
        min="0"
        step="any"
        inputMode="decimal"
        aria-label={t('Amount spent')}
        placeholder={t('Amount spent')}
        value={state.spent}
        onChange={(e) => update({ spent: e.target.value })}
      />
      <progress max={BUDGET} value={Math.min(spent, BUDGET)} aria-label={t('Budget used')} />
      <p role="status">{left >= 0 ? t('{amount} left', { amount: left }) : t('{amount} over budget', { amount: -left })}</p>
    </>
  );
}

function LockScreen({ state, update }: ScreenProps) {
  const t = useTranslate();
  return (
    <>
      <h3>
        <span aria-hidden="true">{state.locked ? '🔒' : '🔓'}</span> {t(state.locked ? 'Journal locked' : 'Journal open')}
      </h3>
      <p role="status">{t(state.locked ? 'Your pages are hidden.' : 'Try the app lock.')}</p>
      <button type="button" className="go" onClick={() => update({ locked: !state.locked })}>
        {t(state.locked ? 'Unlock' : 'Lock now')}
      </button>
    </>
  );
}

const STEPS: Array<{ title: string; text: string; Screen: ComponentType<ScreenProps> }> = [
  { title: 'Plan your day', text: 'Tick off a task to see your day move forward.', Screen: PlannerScreen },
  { title: 'Check in with yourself', text: 'Choose the mood that fits right now.', Screen: MoodScreen },
  { title: 'Write on paper you like', text: 'Pick a paper style and type a line.', Screen: NotesScreen },
  { title: 'Watch your spending', text: 'Enter an amount to see the envelope update.', Screen: BudgetScreen },
  { title: 'Keep it private', text: 'Lock the journal with one tap. The app uses a PIN, fingerprint or face unlock.', Screen: LockScreen },
];

export function ProductTour() {
  const t = useTranslate();
  const [step, setStep] = useState(0);
  const [state, setState] = useState(START);
  const update = (patch: Partial<TourState>) => setState((old) => ({ ...old, ...patch }));
  const { title, text, Screen } = STEPS[step];
  const isLast = step === STEPS.length - 1;

  const next = () => {
    if (isLast) setState(START);
    setStep(isLast ? 0 : step + 1);
  };

  return (
    <section className="tour">
      <h1>{t('Try ePaper Journal in five steps')}</h1>
      <p>{t('Explore a planner, mood check-in, paper notes, budget and app lock, right here in your browser.')}</p>
      <section className="stage" aria-label={t('Product Tour')}>
        <section className="info">
          <section aria-live="polite">
            <p>{t('Step {step} of {total}', { step: step + 1, total: STEPS.length })}</p>
            <progress max={STEPS.length} value={step + 1} aria-label={t('Tour progress')} />
            <h2>{t(title)}</h2>
            <p>{t(text)}</p>
          </section>
          <p className="choices">
            <button type="button" disabled={step === 0} onClick={() => setStep(step - 1)}>{t('Back')}</button>
            <button type="button" className="go" onClick={next}>{t(isLast ? 'Start again' : 'Next')}</button>
          </p>
          {isLast && <p><a href={PLAY_URL}>{t('Start your 7-day free trial')}</a></p>}
          <p className="small">{t('A simplified demo, not actual app screens. Nothing you type is saved.')}</p>
        </section>
        <section className="phone" aria-label={t('Demo screen')}>
          <Screen state={state} update={update} />
        </section>
      </section>
    </section>
  );
}
