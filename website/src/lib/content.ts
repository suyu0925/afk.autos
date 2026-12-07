import { getCollection, type CollectionEntry } from 'astro:content';
import type { Section } from './site';

export type Entry = CollectionEntry<Section>;

export async function getVisibleEntries<Collection extends Section>(collection: Collection) {
  const entries = await getCollection(collection, ({ data }) => import.meta.env.DEV || !data.draft);
  return entries.sort((first, second) =>
    second.data.date.localeCompare(first.data.date) || first.id.localeCompare(second.id)
  );
}

export function entryPath(entry: Entry) {
  const slug = entry.id.split('/').map(encodeURIComponent).join('/');
  return `/${entry.collection}/${slug}/`;
}

export function formatDate(date: string) {
  return date.replaceAll('-', '.');
}
