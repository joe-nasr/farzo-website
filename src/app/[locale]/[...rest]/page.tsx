import { notFound } from 'next/navigation';

/** Any unknown route under a locale renders the localized bilingual 404 page. */
export default function CatchAllPage() {
  notFound();
}
