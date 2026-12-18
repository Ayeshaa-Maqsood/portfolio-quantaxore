/**
 * Layout keyframes for the hero "code → product" morph.
 *
 * Every block exists in every stage; only its rectangle (x, y, w, h in % of the
 * device frame) and opacity change. Interpolating between these keyframes is
 * what makes code lines physically rearrange into an interface.
 *
 * Stages: 0 = code editor, 1 = website, 2 = dashboard, 3 = mobile app.
 */

export const STAGES = [
  { id: 'code', label: 'Code', chrome: 'App.jsx — quantaxore' },
  { id: 'web', label: 'Website', chrome: 'yourproduct.com' },
  { id: 'dash', label: 'Dashboard', chrome: 'app.yourproduct.com/overview' },
  { id: 'mobile', label: 'Mobile', chrome: '9:41' },
];

/** Device frame rect within the visual box, per stage: [x, y, w, h, radius(px)] */
export const FRAME = [
  [0, 5, 100, 90, 18],
  [0, 5, 100, 90, 18],
  [0, 5, 100, 90, 18],
  [29, 0, 42, 100, 36],
];

// Code-line geometry, all in % of the frame.
const LINE_TOP = 15;
const LINE_GAP = 7.1;
const LINE_H = 4.4;
const CHAR_W = 1.42;
const codeRect = (line, indent, chars) => [11 + indent * 3.6, LINE_TOP + line * LINE_GAP, chars * CHAR_W + 1, LINE_H];

/*
 * Code tokens: [className, text]. Classes map to syntax colours in hero.css.
 * Kept short so each line fits the frame width at every breakpoint.
 */
export const BLOCKS = [
  {
    id: 'nav',
    kind: 'nav',
    code: [['k', 'import'], ['p', ' { build, ship } '], ['k', 'from'], ['s', " 'quantaxore'"], ['p', ';']],
    indent: 0,
    rects: [null, [5, 13, 90, 6], [26, 13, 70, 6], [7, 11, 86, 5]],
    opacity: [1, 1, 1, 1],
  },
  {
    id: 'title',
    kind: 'title',
    code: [['k', 'const'], ['v', ' product'], ['p', ' = '], ['f', 'build'], ['p', '({']],
    indent: 0,
    rects: [null, [8, 27, 50, 9], [26, 22, 34, 5], [7, 47, 80, 6]],
    opacity: [1, 1, 1, 1],
  },
  {
    id: 'sub',
    kind: 'text',
    code: [['a', 'idea'], ['p', ': '], ['s', "'your next big thing'"], ['p', ',']],
    indent: 1,
    rects: [null, [8, 39, 40, 6], [26, 28.5, 22, 3], [7, 55, 66, 5]],
    opacity: [1, 1, 1, 1],
  },
  {
    id: 'cta',
    kind: 'button',
    code: [['a', 'action'], ['p', ': '], ['t', '<Button'], ['a', ' primary'], ['t', ' />'], ['p', ',']],
    indent: 1,
    rects: [null, [8, 49, 17, 7], [80, 22, 16, 6], [7, 62, 86, 6.5]],
    opacity: [1, 1, 1, 1],
  },
  {
    id: 'media',
    kind: 'media',
    code: [['a', 'hero'], ['p', ': '], ['t', '<Visual'], ['a', ' motion'], ['p', '='], ['s', '"subtle"'], ['t', ' />'], ['p', ',']],
    indent: 1,
    rects: [null, [61, 24, 32, 33], [74, 54, 22, 41], [7, 18, 86, 26]],
    opacity: [1, 1, 1, 1],
  },
  {
    id: 'c1',
    kind: 'card',
    code: [['a', 'web'], ['p', ': '], ['k', 'true'], ['p', ',']],
    indent: 1,
    rects: [null, [5, 63, 28.5, 27], [26, 34, 22, 17], [7, 71, 41, 12]],
    opacity: [1, 1, 1, 1],
  },
  {
    id: 'c2',
    kind: 'card',
    code: [['a', 'mobile'], ['p', ': '], ['k', 'true'], ['p', ',']],
    indent: 1,
    rects: [null, [35.75, 63, 28.5, 27], [50, 34, 22, 17], [52, 71, 41, 12]],
    opacity: [1, 1, 1, 1],
  },
  {
    id: 'c3',
    kind: 'card',
    code: [['a', 'ai'], ['p', ': '], ['s', "'assist'"], ['p', ',']],
    indent: 1,
    rects: [null, [66.5, 63, 28.5, 27], [74, 34, 22, 17], [7, 86, 86, 9]],
    opacity: [1, 1, 1, 1],
  },
  {
    id: 'side',
    kind: 'side',
    code: [['p', '});']],
    indent: 0,
    rects: [null, [5, 20, 4, 60], [4, 13, 19, 82], [3, 20, 3, 60]],
    opacity: [1, 0, 1, 0],
  },
  {
    id: 'chart',
    kind: 'chart',
    code: [['f', 'ship'], ['p', '(product, { '], ['a', 'analytics'], ['p', ': '], ['k', 'true'], ['p', ' });']],
    indent: 0,
    line: 10, // leaves a blank line above, like real code
    rects: [null, [36, 63, 28, 27], [26, 54, 46, 41], [7, 86, 86, 9]],
    opacity: [1, 0, 1, 0],
  },
].map((b, i) => {
  const line = b.line ?? i;
  const chars = b.code.reduce((n, [, t]) => n + t.length, 0);
  const rects = [...b.rects];
  rects[0] = codeRect(line, b.indent, chars);
  return { ...b, line, rects };
});

export const LINE_COUNT = 11;
export const lineTop = (line) => LINE_TOP + line * LINE_GAP;
export const LINE_HEIGHT = LINE_H;
