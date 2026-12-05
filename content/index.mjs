// Moocsoft publishes guides for its two flagship apps only: Math Riddles and Frugal.
import financialGoals from './new-year-financial-goals-2027.mjs';
import { readerGuides } from './reader-calculators.mjs';
import savings from './savings.mjs';
import moreSavings from './savings-more.mjs';
import savingsChallenges from './savings-challenges.mjs';
import irregularSavings from './savings-irregular.mjs';
import multipleSavings from './savings-multiple.mjs';
import noSpendSavings from './savings-no-spend.mjs';
import { annualBillsGuides } from './savings-annual-bills.mjs';
import weeklyMonthlySavings from './savings-weekly-monthly.mjs';
import savingsReconciliation from './savings-reconciliation.mjs';
import math from './math.mjs';
import moreMath from './math-more.mjs';
import mathPractice from './math-practice.mjs';
import mathPatterns from './math-patterns.mjs';
import mathRoundRobin from './math-round-robin.mjs';
import cafeMystery from './math-cafe-mystery.mjs';
import elapsedTime from './math-elapsed-time.mjs';
import percentagePoints from './math-percentage-points.mjs';
import unitPriceComparison from './math-unit-prices.mjs';
import restaurantBillStory from './math-split-bill.mjs';
import fourFours from './four-fours.mjs';

export const guides = [financialGoals, ...readerGuides, ...savings, ...moreSavings, ...savingsChallenges, ...irregularSavings, ...multipleSavings, ...noSpendSavings, ...annualBillsGuides, ...weeklyMonthlySavings, ...savingsReconciliation, ...math, ...moreMath, ...mathPractice, ...mathPatterns, ...mathRoundRobin, ...cafeMystery, ...elapsedTime, ...percentagePoints, ...unitPriceComparison, ...restaurantBillStory, ...fourFours];
