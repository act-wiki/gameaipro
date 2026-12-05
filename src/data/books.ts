export type BookId = '2021' | 'vol3' | 'vol2' | 'vol1';

export interface BookMeta {
  id: BookId;
  title: string;
  shortTitle: string;
  chapterCount: number;
}

export const BOOKS: BookMeta[] = [
  {
    id: '2021',
    title: 'Game AI Pro 2021',
    shortTitle: '2021',
    chapterCount: 17,
  },
  {
    id: 'vol3',
    title: 'Game AI Pro 3',
    shortTitle: '第 3 卷',
    chapterCount: 42,
  },
  {
    id: 'vol2',
    title: 'Game AI Pro 2',
    shortTitle: '第 2 卷',
    chapterCount: 42,
  },
  {
    id: 'vol1',
    title: 'Game AI Pro',
    shortTitle: '第 1 卷',
    chapterCount: 48,
  },
];

export const BOOK_MAP: Record<BookId, BookMeta> = Object.fromEntries(
  BOOKS.map((b) => [b.id, b]),
) as Record<BookId, BookMeta>;
