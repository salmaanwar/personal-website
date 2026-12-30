// Where answers go: Send opens the visitor's email app, addressed here.
const ANSWERS_EMAIL = 'salmaahmedanwar@gmail.com';

// Instagram handle without the @. Empty = a placeholder is shown.
const INSTAGRAM_HANDLE = '';

// Shown in order, one per wrong guess.
const WRONG = [
  'Nope. Are you sure we’ve met? Try again.',
  'Bold guess. Wrong, but bold. Try again.',
  'My favourite thing is judging you for that answer. Try again.',
  'Hint: it ignores me and I love it anyway. Try again.',
];

const QUESTIONS = {
  start: 'Do I personally know you?',
  yes: 'What’s my fav thing ever?',
  no: 'Why should we know each other?',
  right: 'Okay, you do know me.',
};

const insta = document.querySelector('.insta');
const dialog = document.querySelector('.ask');
const form = dialog.querySelector('form');
const title = dialog.querySelector('h2');
const choices = dialog.querySelector('.choices');
const reply = dialog.querySelector('.reply');
const textarea = dialog.querySelector('textarea');
const note = dialog.querySelector('.note');
const submit = reply.querySelector('button');
const handle = dialog.querySelector('.handle');
let misses = 0;
let step = 'start';

function show(next) {
  step = next;
  title.textContent = QUESTIONS[step];
  choices.hidden = step !== 'start';
  reply.hidden = step !== 'yes' && step !== 'no';
  handle.hidden = step !== 'right';
  submit.textContent = step === 'yes' ? 'Guess' : 'Send';
  note.textContent = '';
  if (!reply.hidden) textarea.focus();
}

function openAsk() {
  form.reset();
  misses = 0;
  show('start');
  dialog.showModal();
}

insta.addEventListener('click', openAsk);

choices.addEventListener('click', (e) => {
  if (e.target.dataset.answer) show(e.target.dataset.answer);
});
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });

function checkGuess() {
  if (/\bcats?\b/i.test(textarea.value)) {
    handle.textContent = `@${INSTAGRAM_HANDLE || '[your handle]'}`;
    if (INSTAGRAM_HANDLE) handle.href = `https://www.instagram.com/${INSTAGRAM_HANDLE}/`;
    show('right');
    handle.focus();
    return;
  }
  note.textContent = WRONG[misses % WRONG.length];
  misses += 1;
  textarea.select();
}

// Enter submits a guess; Shift+Enter still adds a line.
textarea.addEventListener('keydown', (e) => {
  if (step === 'yes' && e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
    e.preventDefault();
    form.requestSubmit();
  }
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (step === 'yes') return checkGuess();
  if (!ANSWERS_EMAIL) {
    note.textContent = 'Sending isn’t connected yet, so this wasn’t sent.';
    return;
  }
  const subject = encodeURIComponent(QUESTIONS[step]);
  const body = encodeURIComponent(textarea.value);
  location.href = `mailto:${ANSWERS_EMAIL}?subject=${subject}&body=${body}`;
});

// Keep the NDA tooltip inside the screen when nera sits near the right edge.
const nda = document.querySelector('.nda');
const tip = nda.querySelector('.tip');
function placeTip() {
  tip.style.setProperty('--shift', '0px');
  const overflow = tip.getBoundingClientRect().right - (document.documentElement.clientWidth - 16);
  if (overflow > 0) tip.style.setProperty('--shift', `${-overflow}px`);
}
nda.addEventListener('pointerenter', placeTip);
nda.addEventListener('focusin', placeTip);
