import { table } from './apps.mjs';

// Chessboard answers for the count-rectangles guide (8 × 8 grid, 9 lines each way).
export const chessboard = {
  rectangles: (9 * 8 / 2) ** 2,
  squaresBySize: Array.from({ length: 8 }, (_, i) => [i + 1, (8 - i) ** 2]),
  squares: Array.from({ length: 8 }, (_, i) => (8 - i) ** 2).reduce((sum, count) => sum + count, 0),
};
// Two short columns fit a phone, so skip the shared 420px table minimum.
const compactTable = html => html.replace('class="guide-table"', 'class="guide-table is-compact"');

const rectangleCounter = `<section class="rectangle-counter" id="rectangle-counter" tabindex="-1" aria-labelledby="rectangle-counter-heading">
  <h2 id="rectangle-counter-heading">How many rectangles are in your grid?</h2>
  <p>Use a complete grid of square cells. Include every rectangle whose sides follow the grid lines.</p>
  <div class="rectangle-inputs" data-grid-inputs hidden>
    <label>Rows<input id="rectangle-rows" type="number" min="1" max="30" step="1" value="2" required inputmode="numeric" aria-describedby="rectangle-range rectangle-error"></label>
    <label>Columns<input id="rectangle-columns" type="number" min="1" max="30" step="1" value="3" required inputmode="numeric" aria-describedby="rectangle-range rectangle-error"></label>
    <small id="rectangle-range">Enter 1 to 30 cells on each side.</small>
  </div>
  <noscript><p>The example shows a 2 × 3 grid. To count a different grid by hand, <a href="#step-4">use the boundary formula</a>.</p></noscript>
  <p id="rectangle-error" role="status"></p>
  <div data-grid-output>
    <div class="rectangle-overview">
      <div aria-live="polite" aria-atomic="true">
        <dl class="rectangle-counts">
          <div><dt>Total rectangles</dt><dd data-count="total">18</dd></div>
          <div><dt>Squares</dt><dd data-count="squares">8</dd></div>
          <div><dt>Non-square rectangles</dt><dd data-count="other">10</dd></div>
        </dl>
      </div>
      <figure class="rectangle-drawing">
        <svg aria-hidden="true" focusable="false" viewBox="-0.1 -0.1 3.2 2.2">
          <rect data-example-shape x="0" y="0" width="2" height="1"></rect>
          <path data-grid-lines d="M0 0V2 M1 0V2 M2 0V2 M3 0V2 M0 0H3 M0 1H3 M0 2H3"></path>
        </svg>
        <figcaption data-example-caption>The highlighted rectangle spans 1 row and 2 columns. It fits in 4 positions in this grid.</figcaption>
      </figure>
    </div>
    <h3>Count by choosing boundary lines</h3>
    <ol class="rectangle-steps">
      <li data-step="rows">Choose 2 of the 3 horizontal lines for the top and bottom. That gives 3 × 2 ÷ 2 = 3 pairs.</li>
      <li data-step="columns">Choose 2 of the 4 vertical lines for the left and right sides. That gives 4 × 3 ÷ 2 = 6 pairs.</li>
      <li data-step="total">Multiply the two counts. 3 × 6 = 18 rectangles, including squares.</li>
    </ol>
    <details><summary>How many of those are squares?</summary><p data-square-detail>Count square placements at each side length. There are 6 squares of size 1 × 1 and 2 of size 2 × 2. Together they give 8 squares. Subtract these from 18 to leave 10 non-square rectangles.</p></details>
  </div>
  <p class="rectangle-practice"><a href="#step-5">Try six grid puzzles with answers ↓</a></p>
</section>`;

export default [
  {
    topic: 'math', slug: 'repeating-pattern-puzzles-with-answers', published: '2026-10-06', appPreview: true,
    title: 'Repeating Pattern Puzzles With Answers: Find the Period',
    description: 'Find the minimum period of a repeating pattern, distinguish motifs from concurrent cycles, and try six original puzzles with explained answers.',
    intro: 'The minimum period is the smallest positive shift that leaves a repeating pattern unchanged. For A B A B continuing forever, it is 2, not 4.',
    takeaway: 'Find the shortest repeating motif for a symbol pattern. Use the least common multiple only when independent loops must return together to their complete starting states. A finite prefix alone does not prove future repetition.',
    startAction: ['#step-4', 'Try six repeating-pattern puzzles ↓'],
    previewCopy: {
      heading: 'Enjoy finding the rule? Try a separate riddle collection.',
      description: 'Math Riddles offers number and logic challenges with hints and solutions, plus live 1v1 play. These repeating-pattern exercises were written for the website and are separate from app levels.',
    },
    sections: [
      ['Find the minimum period before a pattern repeats', `<p>A <strong>motif</strong> is a block that repeats; the <strong>minimum period</strong> is the length of the shortest such block. If A B A B is the supplied repeating block, A B already generates the same infinite sequence. Advancing one position changes A to B, while advancing two returns every symbol to the same symbol. The minimum period is therefore 2.</p><p>Test the whole supplied motif, including the join from its end back to its beginning. Matching one pair of letters is not enough.</p>`],
      ['A visible prefix is evidence, not a guarantee', `<p>The four visible terms A B A B could continue with A, but they could also continue with C. Both continuations preserve the four terms already shown. Without a stated rule, neither continuation is forced.</p><p>These exercises explicitly say when a motif repeats forever. In an ordinary puzzle, distinguish “the shortest repeating rule supported by the examples” from a proof about an unspecified future. The <a href="/guides/how-to-solve-number-pattern-puzzles/">number-pattern walkthrough</a> uses the same distinction for finite number sequences.</p>`],
      ['Use LCM when complete independent cycles must return together', `<p>Suppose one dial cycles through three distinct positions and another through four. Both start at their marked starting positions and move one step at the same time. The first returns after 3, 6, 9, 12 steps; the second after 4, 8, 12. Their first shared return is <strong>12 steps</strong>, the least common multiple, or LCM, of 3 and 4.</p><p>This applies to independent loops with those full state-cycle lengths. It is not a shortcut for every symbol motif. If several states display the same symbol, the visible pattern may repeat sooner than the complete state does.</p>`],
      ['Try six original repeating-pattern puzzles', `<p>Answer before opening each explanation. Positions are counted from 1, and a stated repeating block continues unchanged forever. These are website exercises, not solutions to numbered app levels.</p>
<div class="guide-faq">
<details><summary>1. The block A B A B repeats. What is the minimum period?</summary><p><strong>2 positions.</strong> The shorter motif A B generates the same sequence. A shift of one fails because A and B differ. Four is also a period, but it is not the minimum.</p></details>
<details><summary>2. The block C D D C D D repeats. What is the minimum period?</summary><p><strong>3 positions.</strong> C D D occurs twice inside the block. Shifts of one and two both move the first C onto a D; shifting three preserves every symbol.</p></details>
<details><summary>3. The block K K K K repeats. What is the minimum period?</summary><p><strong>1 position.</strong> Every position contains K, including across the block boundary. The supplied four-symbol block is longer than the smallest motif.</p></details>
<details><summary>4. X Y Z repeats forever. What is the 17th symbol?</summary><p><strong>Y.</strong> Five complete three-symbol blocks use 15 positions. Position 17 is the second position of the next block, so it contains Y.</p></details>
<details><summary>5. Independent 4-state and 6-state loops start together. After how many steps do both first return?</summary><p><strong>12 steps.</strong> Return times must be multiples of both 4 and 6. Checking 4, 8 and 12 finds the first value also divisible by 6.</p></details>
<details><summary>6. Only A B A B is shown, with no rule. Must the fifth symbol be A?</summary><p><strong>No.</strong> A B A B A and A B A B C have the same four-symbol prefix. A repeating rule would justify A; the prefix by itself does not.</p></details>
</div>`],
      ['Check what your answer actually establishes', `<p>State the motif, period or shared return time you found. A block’s printed length can differ from its minimum period; a symbol’s position is not a cycle length.</p><p>For another exercise, try <a href="/guides/missing-number-puzzles-with-answers/">missing-number puzzles with answers</a>. For mixed layouts, use the <a href="/guides/math-puzzle-strategies/">math puzzle strategy checklist</a> to write the constraints before calculating.</p>`],
    ],
    sources: [],
    faq: [
      ['Is the minimum period always the printed block length?', 'No. A B A B has a four-symbol printed block but a minimum period of two because A B already repeats.'],
      ['When should I use LCM for a repeating pattern?', 'Use it when independent loops with known full state-cycle lengths must return to their combined starting state together.'],
      ['Can a finite sequence prove what comes next?', 'Not without constraints on its rule. Several continuations can share the same visible prefix.'],
    ],
  },
  {
    topic: 'math', slug: 'count-rectangles-in-a-grid', published: '2026-10-06', modified: '2026-12-05', appPreview: true,
    assets: ['rectangle-counter'],
    leadTool: rectangleCounter,
    showToolAction: false,
    title: 'Count Rectangles in a Grid: Formula, Calculator & Chessboard',
    description: 'Count rectangles and squares in any grid. A chessboard has 1,296 rectangles and 204 squares; a 2 × 3 grid has 18. Use the calculator, formula and six puzzles.',
    intro: 'A 2 × 3 grid contains 18 rectangles, including 8 squares. Change the rows and columns to count your own grid, or follow the formula to see how each pair of boundaries makes a rectangle.',
    takeaway: 'For r rows and c columns, choose two of the r + 1 horizontal lines and two of the c + 1 vertical lines. The total is r(r + 1)c(c + 1) ÷ 4, including squares.',
    startAction: ['#rectangle-counter', 'Count rectangles in my grid ↓'],
    previewCopy: {
      heading: 'Ready for a different kind of math riddle?',
      description: 'After the website grid exercises, explore Math Riddles for a separate collection of number and logic challenges, with hints, solutions and live 1v1 play. The original grid questions here are website practice, separate from app levels.',
    },
    sections: [
      ['Decide which shapes count', `<p>This guide uses a complete rectangular grid with <strong>sides on its horizontal and vertical grid lines</strong>. Squares count as rectangles. Tilted shapes and diagonals do not count, and there are no missing cells or broken lines.</p><p>Rows and columns describe the cells, not the boundary lines. Two rows have three horizontal lines; three columns have four vertical lines. The outer border counts too.</p>`],
      ['Choose boundaries to get 18 rectangles in a 2-by-3 grid', `<p>Each rectangle needs a top and bottom boundary. From three horizontal lines, the possible pairs are first–second, first–third and second–third: <strong>3 choices</strong>. From four vertical lines, there are <strong>6 choices</strong> for the left and right boundaries.</p><p>Every horizontal pair works with every vertical pair, so the total is <strong>3 × 6 = 18</strong>. Each selection identifies exactly one rectangle. You are choosing unordered pairs of distinct lines: swapping “top” and “bottom” does not create another shape.</p>`],
      ['Check the answer by counting every size', table('Rectangles by size in a 2-row, 3-column grid', ['Height × width in cells', 'Number of positions'], [
        ['1 × 1', '6'], ['1 × 2', '4'], ['1 × 3', '2'],
        ['2 × 1', '3'], ['2 × 2', '2'], ['2 × 3', '1'],
        ['Total', '18'],
      ]) + `<p>A rectangle h cells high and w cells wide has (r − h + 1)(c − w + 1) possible positions. For example, a 1-by-2 rectangle fits in two horizontal positions in each of two rows: 2 × 2 = 4. Add all six size counts to confirm 18.</p>`],
      ['Apply the same formula to a larger complete grid', `<p>A grid with r rows has r + 1 horizontal boundaries. The number of pairs is r(r + 1) ÷ 2. Similarly, c columns provide c(c + 1) ÷ 2 vertical pairs. Multiplying gives <strong>r(r + 1)c(c + 1) ÷ 4</strong>.</p><p>For a 3-by-4 grid, the horizontal count is 3 × 4 ÷ 2 = 6 and the vertical count is 4 × 5 ÷ 2 = 10. Therefore it contains 60 rectangles. Use the pair counts before multiplying if the combined formula looks crowded.</p>`],
      ['Try six rectangle-counting questions', `<p>Count rectangles of every size, including squares, with sides on the grid lines. Each question uses a complete grid of square cells.</p>
<div class="guide-faq">
<details><summary>1. How many rectangles are in a 1-row, 1-column grid?</summary><p><strong>1.</strong> Two horizontal and two vertical lines each provide one pair. The single square is also a rectangle.</p></details>
<details><summary>2. How many rectangles are in a 1-row, 4-column grid?</summary><p><strong>10.</strong> There is one horizontal pair and 5 × 4 ÷ 2 = 10 vertical pairs. Counting widths gives 4 + 3 + 2 + 1 = 10.</p></details>
<details><summary>3. How many rectangles are in a 2-row, 2-column grid?</summary><p><strong>9.</strong> Three horizontal lines give three pairs, as do three vertical lines. The total is 3 × 3 = 9.</p></details>
<details><summary>4. How many rectangles are in a 2-row, 3-column grid?</summary><p><strong>18.</strong> Multiply three horizontal pairs by six vertical pairs. The six small cells are only one size within the total.</p></details>
<details><summary>5. How many rectangles are in a 3-row, 4-column grid?</summary><p><strong>60.</strong> Four horizontal lines give six pairs; five vertical lines give ten. Thus 6 × 10 = 60.</p></details>
<details><summary>6. How many rectangles are in a 4-row, 5-column grid?</summary><p><strong>150.</strong> Five horizontal lines give ten pairs; six vertical lines give fifteen. Multiply 10 × 15 = 150.</p></details>
</div>`],
      ['How many rectangles and squares are on a chessboard?', `<p>A chessboard is an 8 × 8 grid, so it has 9 lines in each direction. There are 9 × 8 ÷ 2 = 36 ways to choose two horizontal lines and 36 ways to choose two vertical lines, giving <strong>36 × 36 = ${chessboard.rectangles.toLocaleString('en-US')} rectangles</strong>.</p><p>For squares, count each size separately. A k × k square fits in (9 − k) positions across and (9 − k) down:</p>` + compactTable(table('Squares on an 8 × 8 chessboard, by size', ['Square size', 'Positions'], [
        ...chessboard.squaresBySize.map(([size, count]) => [`${size} × ${size}`, String(count)]),
        ['All squares', String(chessboard.squares)],
      ])) + `<p>So a chessboard has <strong>${chessboard.squares} squares</strong> and ${(chessboard.rectangles - chessboard.squares).toLocaleString('en-US')} rectangles that are not squares. Enter 8 rows and 8 columns in the counter above to check the same totals.</p>`],
      ['Use the free challenge to check your method', `<p>The <a href="/tools/math-puzzle-challenge/">free Math Puzzle Challenge</a> includes the 2-by-3 grid and an answer check. Solve it before opening the hint, then compare the explanation with your boundary pairs. These original website exercises are separate from Math Riddles app levels.</p><p>If you missed a constraint, use the <a href="/guides/math-puzzle-strategies/">puzzle strategy checklist</a>. For another grid task, try <a href="/guides/missing-number-puzzles-with-answers/">missing-number puzzles</a>; for the products, review <a href="/guides/mental-multiplication-tricks/">mental multiplication shortcuts</a>.</p>`],
    ],
    sources: [],
    faq: [
      ['How many rectangles are on a chessboard?', '1,296, including 204 squares. An 8 × 8 board has 9 lines in each direction, so there are 36 × 36 = 1,296 ways to pick two horizontal and two vertical lines.'],
      ['How many squares are on a chessboard?', '204: 64 one-by-one squares, 49 two-by-two, 36, 25, 16, 9, 4 and finally the single 8 × 8 board.'],
      ['Do squares count when counting rectangles?', 'Yes, under the rule used here. A square is a rectangle with equal side lengths. Read the question carefully if it excludes squares.'],
      ['Does turning the grid sideways change the total?', 'No. Swapping rows and columns swaps the two pair counts without changing their product.'],
      ['Can I use the formula on a grid with missing lines?', 'Not directly. The formula assumes every chosen pair of horizontal and vertical lines forms a complete rectangle.'],
    ],
  },
];
