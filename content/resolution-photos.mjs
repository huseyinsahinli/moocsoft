// First photograph in each list is also the article's representative image.
function photo(afterSection, file, alt, caption) {
  const path = '/assets/editorial/resolutions-2027/' + file;
  return { kind: 'photo', afterSection, alt, caption: caption + ' AI-generated editorial illustration.',
    src: path + '.jpg', width: 1200, height: 675,
    webp: [480, 800, 1200].map(width => ({ src: path + '-' + width + '.webp', width, height: width * 9 / 16 })) };
}

export const resolutionPhotos = {
  'new-year-financial-goals-2027': [
    photo(1, "payday-kitchen-budget", "Household envelopes and a calculator on a kitchen table", "Match each amount you set aside to a named expense."),
    photo(2, "annual-bill-envelope", "Coins, a plain envelope and a closed diary near a window", "Give annual expenses their own dates and entries."),
    photo(3, "weekly-grocery-inventory", "A shopper checking pantry supplies before a grocery trip", "Check what is in the cupboard before writing the shopping list."),
  ],
};
