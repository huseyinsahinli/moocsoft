// Shared editorial scenes, not screenshots, measurements or customer records.
// Article-specific diagrams/charts take priority over these topic photographs.
const scenes = {
  savings: {
    alt: 'Three blank kraft-paper envelopes, generic coins and a blank notebook arranged on a table.',
    caption: 'Envelopes and a notebook as an illustration of planning separate savings goals; no balance or saving outcome is shown.',
    de: ['Drei unbeschriftete Kraftpapierumschläge, allgemeine Münzen und ein leeres Notizbuch auf einem Tisch.', 'Umschläge und Notizbuch veranschaulichen die Planung getrennter Sparziele; es werden weder ein Kontostand noch ein Sparergebnis dargestellt.'],
  },
  math: {
    alt: 'Wooden geometric pieces, graph paper and a pencil arranged on a tabletop.',
    caption: 'Objects for exploring shapes and patterns, not a particular app puzzle or solution.',
    de: ['Geometrische Holzteile, kariertes Papier und ein Bleistift auf einer Tischplatte.', 'Gegenstände zum Erkunden von Formen und Mustern, keine bestimmte App-Aufgabe oder Lösung.'],
  },
};

const disclosure = 'AI-generated editorial illustration; not an app screenshot or a customer record.';
const germanDisclosure = 'KI-generierte redaktionelle Illustration; kein App-Screenshot und keine Kundendokumentation.';
const photo = (topic, alt, caption) => ({
  kind: 'photo',
  src: `/assets/editorial/${topic}.jpg`,
  width: 1200,
  height: 675,
  alt,
  caption,
  webp: [480, 800, 1200].map(width => ({ src: `/assets/editorial/${topic}-${width}.webp`, width, height: width * 9 / 16 })),
});

export const editorialPhotos = Object.fromEntries(Object.entries(scenes).map(([topic, scene]) => [topic,
  photo(topic, scene.alt, `${scene.caption} ${disclosure}`),
]));
export const editorialPhotosDe = Object.fromEntries(Object.entries(scenes).map(([topic, scene]) => [topic,
  photo(topic, scene.de[0], `${scene.de[1]} ${germanDisclosure}`),
]));
