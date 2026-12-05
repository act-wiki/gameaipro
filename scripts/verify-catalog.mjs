import { ARTICLES } from '../src/data/articles.ts';
import { BOOKS } from '../src/data/books.ts';

const errors = [];

function assert(cond, message) {
  if (!cond) {
    errors.push(message);
  }
}

function isValidOfficialUrl(url) {
  return (
    typeof url === 'string' &&
    url.startsWith('https://www.gameaipro.com/') &&
    !/[^\x20-\x7E]/.test(url)
  );
}

assert(ARTICLES.length === 149, `Expected 149 articles, got ${ARTICLES.length}`);

const expectedCounts = {
  '2021': 17,
  vol3: 42,
  vol2: 42,
  vol1: 48,
};

for (const book of BOOKS) {
  const expected = expectedCounts[book.id];
  assert(
    book.chapterCount === expected,
    `Book ${book.id} chapterCount is ${book.chapterCount}, expected ${expected}`,
  );
  const items = ARTICLES.filter((a) => a.bookId === book.id);
  assert(
    items.length === expected,
    `Book ${book.id} has ${items.length} articles, expected ${expected}`,
  );
  for (let i = 0; i < items.length; i++) {
    assert(
      items[i].chapter === i + 1,
      `Book ${book.id} index ${i} has chapter ${items[i].chapter}, expected ${i + 1}`,
    );
  }
  for (const intro of book.introResources) {
    assert(
      isValidOfficialUrl(intro.url) && intro.url.endsWith('.pdf'),
      `Invalid intro PDF URL in ${book.id}: ${intro.url}`,
    );
  }
}

const seenIds = new Set();
const seenUrls = new Set();
let demoCount = 0;

for (const a of ARTICLES) {
  assert(!seenIds.has(a.id), `Duplicate article id: ${a.id}`);
  seenIds.add(a.id);

  assert(!seenUrls.has(a.pdfUrl), `Duplicate pdfUrl: ${a.pdfUrl}`);
  seenUrls.add(a.pdfUrl);

  assert(
    typeof a.sectionCn === 'string' && a.sectionCn.trim().length > 0,
    `Empty sectionCn for ${a.id}`,
  );
  assert(
    typeof a.sectionEn === 'string' && a.sectionEn.trim().length > 0,
    `Empty sectionEn for ${a.id}`,
  );
  assert(
    typeof a.titleZh === 'string' && a.titleZh.trim().length > 0,
    `Empty titleZh for ${a.id}`,
  );
  assert(
    typeof a.titleEn === 'string' && a.titleEn.trim().length > 0,
    `Empty titleEn for ${a.id}`,
  );
  assert(
    Array.isArray(a.authors) &&
      a.authors.length >= 1 &&
      a.authors.every((x) => x.trim().length > 0),
    `Invalid authors for ${a.id}`,
  );
  assert(
    isValidOfficialUrl(a.pdfUrl) && a.pdfUrl.endsWith('.pdf'),
    `Invalid pdfUrl for ${a.id}: ${a.pdfUrl}`,
  );

  if (a.demoCodeUrl) {
    demoCount += 1;
    assert(
      isValidOfficialUrl(a.demoCodeUrl) && a.demoCodeUrl.endsWith('.zip'),
      `Invalid demoCodeUrl for ${a.id}: ${a.demoCodeUrl}`,
    );
  }
}

assert(demoCount === 11, `Expected 11 demoCodeUrls, got ${demoCount}`);

const introCount = BOOKS.reduce((sum, b) => sum + b.introResources.length, 0);
assert(introCount === 9, `Expected 9 intro PDFs, got ${introCount}`);

if (errors.length > 0) {
  console.error(`Catalog verification FAILED with ${errors.length} error(s):`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log('Catalog verification PASSED:');
console.log(`  Total articles : ${ARTICLES.length}`);
console.log(
  `  Books          : ${BOOKS.map((b) => `${b.id}=${expectedCounts[b.id]}`).join(', ')}`,
);
console.log(`  Demo code ZIPs : ${demoCount}`);
console.log(`  Intro PDFs     : ${introCount}`);
