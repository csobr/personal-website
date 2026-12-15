import { getAllNotes, NOTES_URL } from '../lib/notes';

export default function sitemap() {
  const notes = getAllNotes();

  return [
    {
      url: 'https://sihamhadi.com',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1.0,
      images: ['https://sihamhadi.com/images/siham-hadi.png'],
    },
    {
      url: NOTES_URL,
      lastModified: notes[0]?.date ? new Date(notes[0].date) : new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...notes.map((note) => ({
      url: `${NOTES_URL}/${note.slug}`,
      lastModified: note.date ? new Date(note.date) : undefined,
      changeFrequency: 'yearly',
      priority: 0.7,
    })),
  ];
}
