import { table } from './apps.mjs';

// Invented label and measured-yield examples, not food-composition data or app results.
export const riceBatches = [
  { id: 'A', dryGrams: 150, cookedGrams: 420, portionGrams: 140, kcalPer100g: 360, dryEquivalent: 50, portionCalories: 180 },
  { id: 'B', dryGrams: 150, cookedGrams: 480, portionGrams: 140, kcalPer100g: 360, dryEquivalent: 43.75, portionCalories: 157.5 },
  { id: 'C', dryGrams: 120, cookedGrams: 300, portionGrams: 75, kcalPer100g: 360, dryEquivalent: 30, portionCalories: 108 },
];

// USDA FoodData Central SR Legacy records (water g and kcal per 100 g), checked 2026-12-05.
// Cooked weight ÷ dry weight = dry matter share raw ÷ dry matter share cooked.
export const usdaRice = {
  white: { raw: { fdcId: 168877, water: 11.62, kcal: 365 }, cooked: { fdcId: 168878, water: 68.44, kcal: 130 } },
  brown: { raw: { fdcId: 169703, water: 11.8, kcal: 367 }, cooked: { fdcId: 169704, water: 70.27, kcal: 123 } },
};
const yieldOf = ({ raw, cooked }) => (100 - raw.water) / (100 - cooked.water);
export const riceYield = { white: yieldOf(usdaRice.white), brown: yieldOf(usdaRice.brown) };
export const dryChartGrams = [30, 40, 50, 60, 75, 80, 90, 100, 120, 150, 200, 250, 300, 500, 1000];
export const cookedChartGrams = [100, 140, 150, 180, 200, 250, 300];
const grams = value => value >= 1000 ? `${(value / 1000).toLocaleString('en-US', { maximumFractionDigits: 2 })} kg` : `${value} g`;
const approx = value => grams(Math.round(value));
// Three short columns fit a phone, so these charts skip the shared 420px table minimum.
const compact = html => html.replace('class="guide-table"', 'class="guide-table is-compact"');

export default [{
  topic: 'nutrition', slug: 'dry-to-cooked-rice-weight', published: '2026-10-15', modified: '2026-12-05',
  startAction: ['#step-1', 'See the rice weight chart ↓'],
  title: 'Dry to Cooked Rice Weight Chart: 50 g Dry Is About 140\u00a0g',
  description: '50 g of dry white rice weighs about 140 g cooked; brown rice about 148 g. See a USDA-based chart from 30 g to 1 kg, plus cooked-to-dry conversions.',
  intro: '50 g of dry white rice weighs about 140 g once cooked, and 50 g of brown rice about 148 g. USDA reference data put cooked white rice at about 2.8 times its dry weight and brown rice at about 3 times. Use the chart below, then weigh one batch of your own if you need an exact figure for your pot.',
  takeaway: 'Cooked white rice ≈ dry weight × 2.8. Cooked brown rice ≈ dry weight × 3. To go back from cooked to dry, divide by the same number. Your own pot can differ, so weigh one batch before and after cooking when precision matters.',
  appPreview: true, showToolAction: false,
  previewCopy: {
    heading: 'Keep the weighed calculation beside your meal photo.',
    description: 'NutriLens estimates calories and macros from a meal photo. It does not weigh rice or recover your batch yield; keep this calculation separately when reviewing a photo estimate.',
  },
  sections: [
    ['Dry to cooked rice weight chart: 30 g to 1 kg', `<p>Multiply dry white rice by <strong>2.8</strong> and dry brown rice by <strong>about 3</strong>. So <strong>30 g dry white rice is about 84 g cooked, 40 g is about 112 g and 50 g is about 140 g</strong>.</p>` + compact(table('Dry to cooked rice weight from USDA FoodData Central reference values. Cooked weights are approximate, rounded to the nearest gram.', ['Dry rice', 'White, cooked', 'Brown, cooked'], dryChartGrams.map(dry => [
      grams(dry), approx(dry * riceYield.white), approx(dry * riceYield.brown),
    ]))) + `<p><strong>Calories do not change when rice cooks</strong>, because the added weight is water. USDA lists dry long-grain white rice at ${usdaRice.white.raw.kcal} kcal per 100 g, so 50 g dry is about ${Math.round(50 * usdaRice.white.raw.kcal / 100)} kcal whether you weigh it as 50 g dry or about 140 g cooked.</p>` + `<h3>Cooked to dry rice: work backward</h3><p>Divide cooked weight by 2.8 for white rice or by about 3 for brown rice. For example, <strong>180 g of cooked white rice came from about 64 g dry</strong>, and 250 g cooked came from about 89 g dry.</p>` + compact(table('Cooked rice weight back to approximate dry weight, using the same USDA reference values.', ['Cooked rice', 'White, dry', 'Brown, dry'], cookedChartGrams.map(cooked => [
      grams(cooked), approx(cooked / riceYield.white), approx(cooked / riceYield.brown),
    ]))) + `<h3>Where the 2.8 and 3 come from</h3><p>The <a href="https://fdc.nal.usda.gov/" target="_blank" rel="noopener">USDA FoodData Central</a> database lists raw long-grain white rice at ${usdaRice.white.raw.water} g water per 100 g (FDC ${usdaRice.white.raw.fdcId}) and cooked long-grain white rice at ${usdaRice.white.cooked.water} g (FDC ${usdaRice.white.cooked.fdcId}). The rice itself does not change, only the water around it, so cooked weight is (100 − ${usdaRice.white.raw.water}) ÷ (100 − ${usdaRice.white.cooked.water}) = <strong>${riceYield.white.toFixed(2)}×</strong> the dry weight. The energy values agree: ${usdaRice.white.raw.kcal} kcal ÷ ${usdaRice.white.cooked.kcal} kcal ≈ 2.8. Long-grain brown rice (FDC ${usdaRice.brown.raw.fdcId} and ${usdaRice.brown.cooked.fdcId}) gives ${riceYield.brown.toFixed(2)}×.</p><p>These are reference averages, not a measurement of your pot. Rice cooked with more water, drained pasta-style or left to steam dry will weigh more or less. When you need an exact figure, record three weights: dry rice before cooking, the whole cooked batch and your portion. The next section shows how.</p>`],
    ['Convert one cooked portion to dry-equivalent grams', `<p>Unlike the USDA-based chart above, these are <strong>invented worksheet figures</strong>, not USDA rice values, recommended portions or NutriLens scan results. Assume plain rice cooked with water, all the rice retained, and the finished batch reasonably uniform. The illustrative dry label says <strong>360 kcal per 100 g</strong>.</p><p class="guide-formula">Dry-equivalent grams = dry batch grams × (portion grams ÷ cooked batch grams)<br>Portion calorie estimate = dry-equivalent grams × dry-label kcal per 100 g ÷ 100</p><p>In batch A, 150 g dry rice yields 420 g cooked. Your 140 g portion is <strong>140 ÷ 420 = one third</strong> of the cooked batch. Its dry equivalent is <strong>150 × one third = 50 g</strong>. The example label therefore gives <strong>50 × 360 ÷ 100 = 180 kcal</strong>.</p>` + table('Batch A: an illustrative dry-label calculation, not real product nutrition data', ['Record', 'Example value', 'What it describes'], [
      ['Dry rice weighed before cooking', '150 g', 'The rice covered by the dry label'],
      ['Whole cooked rice batch, excluding pot', '420 g', 'The finished yield used for portioning'],
      ['Cooked portion', '140 g', 'One third of that same batch'],
      ['Dry-equivalent amount', '50 g', 'The quantity to scale against the dry label'],
      ['Approximate label-based portion estimate', '180 kcal', 'One third of the 540 kcal batch estimate'],
    ]) + `<p>The wrong-basis calculation, <strong>140 × 360 ÷ 100 = 504 kcal</strong>, treats cooked grams as dry grams. Do not also add a cooked-food entry: that would count the rice twice. Label-based bookkeeping remains approximate, not a laboratory measurement.</p>`],
    ['Why the same cooked weight can represent different dry amounts', `<p>Now suppose another 150 g dry batch finishes at 480 g cooked. With the same invented label, both whole batches start with a 540 kcal estimate, but a 140 g serving is a different fraction of each yield:</p>` + table('Two invented plain-rice batches: equal dry input, different measured cooked yields', ['Batch', 'Dry input', 'Cooked batch', 'Cooked portion', 'Dry equivalent', 'Portion estimate'], riceBatches.slice(0, 2).map(item => [
      item.id, `${item.dryGrams} g`, `${item.cookedGrams} g`, `${item.portionGrams} g`, `${item.dryEquivalent} g`, item.id === 'B' ? '157.5 kcal (about 158)' : `${item.portionCalories} kcal`,
    ])) + `<p>For B, <strong>150 × 140 ÷ 480 = 43.75 g</strong> dry equivalent, giving <strong>43.75 × 360 ÷ 100 = 157.5 kcal</strong>, or about 158. More water-containing yield spreads the same batch estimate over more grams; it does not create rice calories.</p><p>There is no universal ratio in these examples. Rinsed or drained-away solids and rice left in the pan are not modeled. Discarded material weakens the retained-batch assumption. Do not generalize this plain-rice worksheet to meat or every cooked food.</p>`],
    ['Try a portion—and spot when information is missing', `<div class="guide-faq"><details data-rice-practice><summary>A plain batch uses 120 g dry rice and weighs 300 g cooked. What does a 75 g cooked portion represent?</summary><p><strong>75 ÷ 300 = one quarter</strong>, so the dry equivalent is <strong>120 × 0.25 = 30 g</strong>. With the invented 360 kcal per 100 g dry label: <strong>30 × 360 ÷ 100 = 108 kcal</strong>. Check: the 432 kcal batch estimate divided by four also gives 108.</p></details><details data-rice-practice><summary>You have 150 g cooked rice, but the batch yield is unknown. Can you calculate its dry equivalent?</summary><p><strong>Not from that weight alone.</strong> Use a suitable cooked-food reference if available and retain preparation uncertainty. Do not borrow batch A’s yield as a measurement of your rice. Next time, record the dry input and cooked yield.</p></details></div>`],
    ['Keep additions outside the plain-rice conversion', `<p>For sauce added only to your plate, record its quantity against its matching reference, once. Do not spread it across the rice batch.</p><p>If additions are mixed into the whole batch, use a recipe total and matching measured finished mixture, not the plain-rice yield above. Follow the <a href="/guides/track-calories-homemade-meals/">homemade-meal batch worksheet</a>. Unknown oil stays unknown; this conversion cannot supply a guessed amount.</p>`],
    ['Use a photo as context, not a replacement for weights', `<p><a href="/nutrilens/">NutriLens</a> estimates calories and macros from a new meal photo or gallery image; it cannot establish rice weight or batch yield. Keep calculations separately. Automatic import, barcode reading and manual correction are not promised here.</p><p>Use the store links on this page for that photo workflow. The <a href="https://apps.apple.com/us/app/nutrilens-food-ai-scanner/id6755138291">official iOS listing</a> describes subscriptions and scan credit packs, with detailed analysis and saved history in Premium. Check current platform access. This is record-keeping education, not a calorie target, personal dietary advice or an allergy assessment.</p>`],
  ],
  sources: ['energy', 'portions', 'nutritionStore'],
  faq: [
    ['How much does 50 g of dry rice weigh when cooked?', 'About 140 g for white rice and about 148 g for brown rice, using USDA reference values. Weigh your own batch if you need an exact number, because cooking water and method change the result.'],
    ['How much dry rice makes 250 g of cooked rice?', 'About 89 g of dry white rice or about 84 g of dry brown rice. Divide the cooked weight by 2.8 for white rice or by about 3 for brown rice.'],
    ['Should I weigh rice dry or cooked?', 'Either can work when the reference matches the measured preparation. Use a dry label with dry grams or an appropriate cooked-food entry with cooked grams. To combine a dry label with a cooked portion, measure the dry input and cooked yield of the same batch.'],
    ['What is the dry to cooked rice ratio by weight?', 'About 1 to 2.8 for white rice and about 1 to 3 for brown rice, based on USDA FoodData Central values. Treat it as a reference average: your own batch can differ, so the worksheet below uses a measured batch yield when you need precision.'],
    ['How do I convert 140 g cooked rice to dry grams?', 'You need the batch relationship. In the invented example, 150 g dry becomes 420 g cooked, so 150 × 140 ÷ 420 = 50 g dry equivalent. A different cooked yield gives a different result.'],
    ['Can cooked weight alone tell me the dry equivalent?', 'No. A cooked portion weight does not supply the original dry input or finished batch yield. Use a suitable cooked-food reference if available, rather than presenting an assumed conversion as measured.'],
    ['Does NutriLens measure how much water the rice absorbed?', 'No such measurement is promised here. NutriLens provides meal-photo estimates; keep separately measured weights and batch calculations in your own notes.'],
  ],
}];
