export type BookId = '2021' | 'vol3' | 'vol2' | 'vol1';

export interface IntroResource {
  labelZh: string;
  labelEn: string;
  url: string;
}

export interface BookMeta {
  id: BookId;
  title: string;
  shortTitle: string;
  chapterCount: number;
  introResources: IntroResource[];
}

export const BOOKS: BookMeta[] = [
  {
    id: '2021',
    title: 'Game AI Pro 2021',
    shortTitle: '2021',
    chapterCount: 17,
    introResources: [],
  },
  {
    id: 'vol3',
    title: 'Game AI Pro 3',
    shortTitle: '第 3 卷',
    chapterCount: 42,
    introResources: [
      {
        labelZh: '前言',
        labelEn: 'Preface',
        url: 'https://www.gameaipro.com/GameAIPro3/GameAIPro3_Preface.pdf',
      },
      {
        labelZh: '作者简介',
        labelEn: 'Author Bios',
        url: 'https://www.gameaipro.com/GameAIPro3/GameAIPro3_Author_Bios.pdf',
      },
      {
        labelZh: '全书索引',
        labelEn: 'Index',
        url: 'https://www.gameaipro.com/GameAIPro3/GameAIPro3_Index.pdf',
      },
    ],
  },
  {
    id: 'vol2',
    title: 'Game AI Pro 2',
    shortTitle: '第 2 卷',
    chapterCount: 42,
    introResources: [
      {
        labelZh: '前言',
        labelEn: 'Preface',
        url: 'https://www.gameaipro.com/GameAIPro2/GameAIPro2_Preface.pdf',
      },
      {
        labelZh: '作者简介',
        labelEn: 'Author Bios',
        url: 'https://www.gameaipro.com/GameAIPro2/GameAIPro2_Authors.pdf',
      },
      {
        labelZh: '全书索引',
        labelEn: 'Index',
        url: 'https://www.gameaipro.com/GameAIPro2/GameAIPro2_Index.pdf',
      },
    ],
  },
  {
    id: 'vol1',
    title: 'Game AI Pro',
    shortTitle: '第 1 卷',
    chapterCount: 48,
    introResources: [
      {
        labelZh: '前言',
        labelEn: 'Preface',
        url: 'https://www.gameaipro.com/GameAIPro/GameAIPro_Preface.pdf',
      },
      {
        labelZh: '作者简介',
        labelEn: 'Author Bios',
        url: 'https://www.gameaipro.com/GameAIPro/GameAIPro_AuthorBios.pdf',
      },
      {
        labelZh: '全书索引',
        labelEn: 'Index',
        url: 'https://www.gameaipro.com/GameAIPro/GameAIPro_Index.pdf',
      },
    ],
  },
];

export const BOOK_MAP: Record<BookId, BookMeta> = Object.fromEntries(
  BOOKS.map((b) => [b.id, b]),
) as Record<BookId, BookMeta>;
