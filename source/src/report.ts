import { Data } from './store';
import { PARTS, monthSummary } from './pay';
import { netEstimate } from './tax';
import { balanceFor, days as dayCount, leftText } from './leave';
import { holName, holidaysInMonth } from './shabbat';
import { fmtDuration, hhmm, money } from './time';
import { dayShort, isHe, monthName, monthShort, nDays, tx } from './i18n';

// The month as a PDF: each A4 page is drawn on a canvas, so Hebrew names and notes come out right,
// then the pages go into a small PDF as images. Web only.

const W = 1240, H = 1754;            // A4 at 150 dpi
const M = 84;                        // page margin
const INK = '#2B1B6E', SUN = '#FFC933', SOFT = '#6F63A8', LILAC = '#EDE7FF', MINT = '#19D3A2', CORAL = '#FF5C5C';
const F = { reg: 'Rubik_400Regular', med: 'Rubik_500Medium', bold: 'Rubik_700Bold', black: 'Rubik_900Black' };

type Row = { date: string; job: string; color: string; times: string; brk: string; worked: string; pay: string; note: string; tint?: string };

function fit(ctx: CanvasRenderingContext2D, text: string, max: number) {
  if (ctx.measureText(text).width <= max) return text;
  let t = text;
  while (t.length > 1 && ctx.measureText(`${t}…`).width > max) t = t.slice(0, -1);
  return `${t}…`;
}

// Splits text into lines no wider than max.
function wrap(ctx: CanvasRenderingContext2D, text: string, max: number) {
  const out: string[] = [];
  let line = '';
  for (const w of text.split(/\s+/)) {
    const next = line ? `${line} ${w}` : w;
    if (ctx.measureText(next).width > max && line) { out.push(line); line = w; } else line = next;
  }
  if (line) out.push(line);
  return out;
}

export async function monthReport(d: Data, y: number, m: number, now = Date.now()) {
  const sum = monthSummary({ ...d, deals: [] }, y, m, now); // private sales stay out of the PDF
  const ymKey = `${y}-${String(m + 1).padStart(2, '0')}`;
  const payslipGross = sum.perJob.filter(p => p.job.payslip).reduce((a, p) => a + p.wage + p.travel + p.holiday + p.off, 0);
  const cash = sum.perJob.filter(p => !p.job.payslip).reduce((a, p) => a + p.wage + p.travel + p.holiday + p.off, 0);
  const net = netEstimate(payslipGross, cash + sum.tips, d.settings, y, m);
  const hols = holidaysInMonth(y, m);
  const allRows = Object.values(sum.perDay).flatMap(x => x.rows);
  const offPay = (jobId: string, kind: string) => allRows.filter(r => r.job.id === jobId && r.off === kind).reduce((a, r) => a + r.offPay, 0);

  // Day rows, one per job per day.
  const rows: Row[] = [];
  for (const day of Object.keys(sum.perDay).sort()) {
    const det = sum.perDay[day];
    const [yy, mm, dd] = day.split('-').map(Number);
    const wd = dayShort(new Date(yy, mm - 1, dd).getDay());
    for (const r of det.rows) {
      let times = r.shifts.map(s => `${hhmm(s.start)}–${s.end ? hhmm(s.end) : tx('now', 'עכשיו')}`).join(', ');
      let tint: string | undefined;
      if (r.off === 'vacation') { times = tx('Vacation day', 'יום חופשה'); tint = MINT; }
      else if (r.off === 'sick') { times = `${tx('Sick day', 'יום מחלה')} ${r.sickDay}${r.offFrac === 0 ? tx(', unpaid', ', ללא תשלום') : r.offFrac === 0.5 ? tx(', half pay', ', חצי תשלום') : ''}`; tint = CORAL; }
      else if (r.holiday > 0 && !r.shifts.length) { times = `${tx('Holiday pay', 'דמי חג')}: ${r.holidayName}`; tint = SUN; }
      else if (!r.shifts.length && r.tips) times = tx('Tips', 'טיפים');
      const hol = hols.find(h => h.date === day);
      const notes = r.shifts.map(s => s.note?.trim()).filter(Boolean) as string[];
      if (hol && r.shifts.length) notes.unshift(holName(hol));
      rows.push({
        date: `${wd} ${dd}`, job: r.job.name, color: r.job.color, times,
        brk: r.shifts.length && r.breakMin ? tx(`${r.breakMin}m`, `${r.breakMin} ד׳`) : '',
        worked: r.netMs ? fmtDuration(r.netMs) : '',
        pay: r.job.rate > 0 || r.tips ? money(r.pay) : '', note: notes.join('  /  '), tint,
      });
    }
  }

  const pages: HTMLCanvasElement[] = [];
  let ctx!: CanvasRenderingContext2D;
  let y0 = 0;
  const newPage = () => {
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    ctx = c.getContext('2d')!;
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, W, H);
    ctx.textBaseline = 'alphabetic';
    pages.push(c);
    y0 = M;
  };
  // Positions are written for left to right; in Hebrew the whole page is mirrored.
  const rtl = isHe();
  const X = (x: number) => (rtl ? W - x : x);
  const text = (t: string, x: number, y: number, font: string, size: number, color = INK, align: CanvasTextAlign = 'left') => {
    ctx.font = `${size}px ${font}`; ctx.fillStyle = color; ctx.direction = rtl ? 'rtl' : 'ltr';
    ctx.textAlign = rtl ? (align === 'left' ? 'right' : align === 'right' ? 'left' : align) : align;
    ctx.fillText(t, X(x), y);
  };
  const round = (x: number, y: number, w: number, h: number, r: number, fill: string, stroke?: string) => {
    ctx.beginPath(); ctx.roundRect(rtl ? W - x - w : x, y, w, h, r); ctx.fillStyle = fill; ctx.fill();
    if (stroke) { ctx.lineWidth = 4; ctx.strokeStyle = stroke; ctx.stroke(); }
  };
  const dot = (x: number, y: number, r: number, fill: string, stroke?: boolean) => {
    ctx.beginPath(); ctx.arc(X(x), y, r, 0, Math.PI * 2); ctx.fillStyle = fill; ctx.fill();
    if (stroke) { ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke(); }
  };
  const bar = (x: number, y: number, w: number, h: number, fill: string) => { ctx.fillStyle = fill; ctx.fillRect(rtl ? W - x - w : x, y, w, h); };

  newPage();
  // Header
  round(M, y0, W - 2 * M, 200, 36, INK);
  text('CLOCK IN', M + 40, y0 + 62, F.black, 26, SUN);
  text(`${monthName(m)} ${y}`, M + 40, y0 + 140, F.black, 68, '#FFFFFF');
  text(d.settings.name || '', W - M - 40, y0 + 62, F.bold, 28, LILAC, 'right');
  const made = new Date(now);
  text(`${tx('Made', 'הופק ב-')}${rtl ? '' : ' '}${made.getDate()} ${monthShort(made.getMonth())} ${made.getFullYear()}`, W - M - 40, y0 + 140, F.med, 24, LILAC, 'right');
  y0 += 240;

  // Totals
  round(M, y0, W - 2 * M, 150, 30, SUN, INK);
  text(tx('Pay before tax', 'שכר לפני מס'), M + 36, y0 + 52, F.bold, 26);
  text(money(sum.pay), M + 36, y0 + 118, F.black, 60);
  text(tx('After-tax estimate', 'הערכה אחרי מס'), W / 2 + 10, y0 + 52, F.bold, 26);
  text(money(net.net), W / 2 + 10, y0 + 118, F.black, 60);
  y0 += 186;
  text(tx(`${fmtDuration(sum.netMs)} worked over ${nDays(sum.days)}`, `${fmtDuration(sum.netMs)} עבודה ב-${nDays(sum.days)}`), M, y0, F.med, 26, SOFT);
  y0 += 44;

  // Per job
  const line = (l: string, mid: string, r: string, strong = false) => {
    text(l, M + 30, y0, strong ? F.black : F.med, 25);
    if (mid) text(mid, M + 520, y0, F.reg, 23, SOFT);
    text(r, W - M - 30, y0, strong ? F.black : F.bold, 25, INK, 'right');
    y0 += 38;
  };
  for (const p of sum.perJob) {
    const items: [string, string, string][] = [];
    for (const part of PARTS) {
      const ms = p.parts[part.key];
      if (ms > 0) items.push([`${part.label} ${Math.round(part.mult * 100)}%`, fmtDuration(ms), money((ms / 3600000) * part.mult * p.job.rate)]);
    }
    if (p.travel) items.push([tx('Travel', 'נסיעות'), '', money(p.travel)]);
    if (p.holiday) items.push([tx('Holiday pay', 'דמי חגים'), '', money(p.holiday)]);
    if (p.vacDays) items.push([tx('Vacation', 'חופשה'), dayCount(p.vacDays), money(offPay(p.job.id, 'vacation'))]);
    if (p.sickDays) items.push([tx('Sick days', 'ימי מחלה'), dayCount(p.sickDays), money(offPay(p.job.id, 'sick'))]);
    if (p.tips) items.push([tx('Tips', 'טיפים'), '', money(p.tips)]);
    const slip = d.payslips[`${ymKey}|${p.job.id}`];
    const h = 64 + items.length * 38 + 46 + (slip?.gross ? 46 : 0);
    round(M, y0, W - 2 * M, h, 26, LILAC);
    dot(M + 42, y0 + 40, 11, p.job.color, true);
    text(fit(ctx, p.job.name, 560), M + 66, y0 + 50, F.black, 32);
    text(`${p.job.rate ? tx(`₪${p.job.rate} an hour`, `₪${p.job.rate} לשעה`) : ''}${p.job.payslip ? '' : `${p.job.rate ? ', ' : ''}${tx('not on a payslip', 'לא בתלוש')}`}`, W - M - 30, y0 + 50, F.med, 23, SOFT, 'right');
    y0 += 100;
    for (const it of items) line(...it);
    line(tx('Total', 'סה״כ'), fmtDuration(p.netMs), money(p.wage + p.tips + p.travel + p.holiday + p.off), true);
    if (slip?.gross) {
      const appGross = p.wage + p.travel + p.holiday + p.off;
      const diff = slip.gross - appGross;
      text(`${tx('Payslip gross', 'ברוטו בתלוש')} ${money(slip.gross)}: ${Math.abs(diff) < 30 ? tx('matches the hours', 'תואם לשעות') : diff < 0 ? tx(`${money(-diff)} less than the hours`, `${money(-diff)} פחות מהשעות`) : tx(`${money(diff)} more than the hours`, `${money(diff)} יותר מהשעות`)}`,
        M + 30, y0 + 4, F.bold, 24, Math.abs(diff) < 30 ? '#0E9C77' : diff < 0 ? CORAL : INK);
      y0 += 46;
    }
    y0 += 26;
  }

  // Vacation and sick days left
  const bal = d.jobs.filter(j => j.payslip && j.rate > 0).map(j => balanceFor(d, j, Math.min(now, new Date(y, m + 1, 0, 23, 59).getTime()))).filter(b => b.from !== 'none');
  for (const b of bal) {
    text(`${b.job.name}: ${tx(`${leftText(b.vacation, b.sick)} left`, `נשארו ${leftText(b.vacation, b.sick)}`)}${b.from === 'payslip' ? '' : tx(' (estimate)', ' (הערכה)')}`, M, y0 + 6, F.med, 24, SOFT);
    y0 += 40;
  }
  y0 += 20;

  // Day table
  const cols = { date: M + 16, job: M + 140, times: M + 380, brk: M + 760, worked: M + 860, pay: W - M - 16 };
  const head = () => {
    round(M, y0, W - 2 * M, 54, 16, INK);
    for (const [k, label] of [['date', tx('Day', 'יום')], ['job', tx('Job', 'עבודה')], ['times', tx('In and out', 'כניסה ויציאה')], ['brk', tx('Break', 'הפסקה')], ['worked', tx('Worked', 'עבדת')]] as const) {
      text(label, cols[k], y0 + 36, F.bold, 22, SUN);
    }
    text(tx('Pay', 'שכר'), cols.pay, y0 + 36, F.bold, 22, SUN, 'right');
    y0 += 70;
  };
  const footer = () => {
    text(tx('From your own clock-ins in Clock In. An estimate: your payslip has the final numbers.', 'לפי הכניסות והיציאות שרשמת ב-Clock In. זו הערכה: המספרים הסופיים בתלוש.'), M, H - 60, F.reg, 20, SOFT);
  };
  text(tx('Day by day', 'יום אחר יום'), M, y0 + 10, F.black, 34);
  y0 += 34;
  head();
  if (!rows.length) { text(tx('No hours this month.', 'אין שעות החודש.'), M + 16, y0 + 10, F.med, 24, SOFT); y0 += 40; }
  rows.forEach((r, i) => {
    ctx.font = `20px ${F.reg}`;
    const noteLines = r.note ? wrap(ctx, r.note, W - 2 * M - 260).slice(0, 3) : [];
    const h = 46 + noteLines.length * 28;
    if (y0 + h > H - 110) { footer(); newPage(); head(); }
    if (i % 2 === 0) round(M, y0 - 8, W - 2 * M, h, 12, '#F7F4FF');
    if (r.tint) bar(M, y0 - 8, 8, h, r.tint);
    text(r.date, cols.date, y0 + 24, F.bold, 23);
    dot(cols.job + 8, y0 + 16, 8, r.color);
    ctx.font = `23px ${F.med}`;
    text(fit(ctx, r.job, 200), cols.job + 24, y0 + 24, F.med, 23);
    ctx.font = `23px ${F.med}`;
    text(fit(ctx, r.times, 360), cols.times, y0 + 24, F.med, 23);
    text(r.brk, cols.brk, y0 + 24, F.reg, 23, SOFT);
    text(r.worked, cols.worked, y0 + 24, F.med, 23);
    text(r.pay, cols.pay, y0 + 24, F.black, 23, INK, 'right');
    noteLines.forEach((l, j) => text(l, cols.job + 24, y0 + 54 + j * 28, F.reg, 20, SOFT));
    y0 += h + 6;
  });
  footer();
  pages.forEach((c, i) => {
    ctx = c.getContext('2d')!;
    text(tx(`Page ${i + 1} of ${pages.length}`, `עמוד ${i + 1} מתוך ${pages.length}`), W - M, H - 60, F.med, 20, SOFT, 'right');
  });

  const jpegs = await Promise.all(pages.map(c => new Promise<Uint8Array>((res, rej) => c.toBlob(b => (b ? b.arrayBuffer().then(a => res(new Uint8Array(a)), rej) : rej(new Error('Could not draw the page'))), 'image/jpeg', 0.9))));
  return pdf(jpegs);
}

// A minimal PDF: one full-page JPEG per A4 page.
function pdf(jpegs: Uint8Array[]) {
  const enc = new TextEncoder();
  const parts: Uint8Array[] = [];
  const offsets: number[] = [];
  let len = 0;
  const put = (u: Uint8Array) => { parts.push(u); len += u.length; };
  const str = (s: string) => put(enc.encode(s));
  const PW = 595.28, PH = 841.89;
  const n = jpegs.length;
  const count = 2 + n * 3;
  str('%PDF-1.4\n%\u00E2\u00E3\u00CF\u00D3\n');
  const obj = (id: number, body: () => void) => { offsets[id] = len; str(`${id} 0 obj\n`); body(); str('\nendobj\n'); };
  obj(1, () => str('<< /Type /Catalog /Pages 2 0 R >>'));
  obj(2, () => str(`<< /Type /Pages /Kids [${jpegs.map((_, i) => `${3 + i * 3} 0 R`).join(' ')}] /Count ${n} >>`));
  jpegs.forEach((jpg, i) => {
    const page = 3 + i * 3, content = page + 1, image = page + 2;
    obj(page, () => str(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PW} ${PH}] /Resources << /XObject << /Im0 ${image} 0 R >> >> /Contents ${content} 0 R >>`));
    const draw = `q ${PW} 0 0 ${PH} 0 0 cm /Im0 Do Q`;
    obj(content, () => str(`<< /Length ${draw.length} >>\nstream\n${draw}\nendstream`));
    obj(image, () => {
      str(`<< /Type /XObject /Subtype /Image /Width ${W} /Height ${H} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpg.length} >>\nstream\n`);
      put(jpg); str('\nendstream');
    });
  });
  const xref = len;
  str(`xref\n0 ${count + 1}\n0000000000 65535 f \n`);
  for (let i = 1; i <= count; i++) str(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
  str(`trailer\n<< /Size ${count + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  return new Blob(parts as BlobPart[], { type: 'application/pdf' });
}

// Drawing takes a moment, so the PDF is made first and shared from a second tap:
// the iPhone only opens the share sheet straight after a tap.
export async function makeMonthReport(d: Data, y: number, m: number) {
  if (typeof document !== 'undefined' && document.fonts) await document.fonts.ready;
  return { blob: await monthReport(d, y, m), name: `Clock In ${monthName(m)} ${y}.pdf` };
}
