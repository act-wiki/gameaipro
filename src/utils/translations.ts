import { getCollection, type CollectionEntry } from 'astro:content';

export type TranslationEntry = CollectionEntry<'translations'>;

export async function getPublishedTranslations(): Promise<TranslationEntry[]> {
  try {
    const entries = await getCollection('translations', ({ data }) => !data.draft);
    return entries.sort(
      (a, b) => b.data.updatedAt.getTime() - a.data.updatedAt.getTime(),
    );
  } catch {
    return [];
  }
}

export async function getTranslationMap(): Promise<Map<string, TranslationEntry>> {
  const entries = await getPublishedTranslations();
  return new Map(entries.map((entry) => [entry.data.articleId, entry]));
}
