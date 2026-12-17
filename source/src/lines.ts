import { isHe } from './i18n';

// One line for each thousand earned in a month.
const LINES_EN = [
  'First thousand this month. Strong start.',
  'Keep it rolling.',
  'Every swipe of the card adds up.',
  'Look at that climb.',
  'Halfway to ₪10,000.',
  "You're on a roll.",
  'Lucky seven.',
  'This is a serious month.',
  "One more and it's five figures.",
  'Five figures. Huge.',
];
const LINES_HE = [
  'האלף הראשון של החודש. פתיחה חזקה.',
  'ממשיכים לגלגל.',
  'כל העברה של הכרטיס מצטברת.',
  'תראה את הטיפוס הזה.',
  'חצי הדרך ל-₪10,000.',
  'אתה ברצף.',
  'שבע, מספר של מזל.',
  'זה חודש רציני.',
  'עוד אחד וזה חמש ספרות.',
  'חמש ספרות. ענק.',
];
// The line for the k-th thousand, or a general one past the list.
export const lineFor = (k: number) => {
  const list = isHe() ? LINES_HE : LINES_EN;
  return k >= 1 && k <= list.length ? list[k - 1] : isHe() ? 'עוד אלף נכנס.' : 'Another thousand earned.';
};
