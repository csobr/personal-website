import { notFound } from 'next/navigation';
import { jost } from '../../../lib/fonts';
import { getAllNotes, NOTES_URL, summarize } from '../../../lib/notes';

const formatDate = (date) =>
  new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

const findNote = (slug) => getAllNotes().find((note) => note.slug === slug);

export const dynamicParams = false;

export const generateStaticParams = () =>
  getAllNotes().map((note) => ({ slug: note.slug }));

export const generateMetadata = async ({ params }) => {
  const { slug } = await params;
  const note = findNote(slug);
  if (!note) return {};

  const url = `${NOTES_URL}/${note.slug}`;
  const description = summarize(note.text);
  const images = note.image
    ? [{ url: `${NOTES_URL}${note.image.src}`, alt: note.image.alt }]
    : undefined;

  return {
    title: { absolute: `${note.title} | Modest Curiosity` },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      title: note.title,
      description,
      siteName: 'Modest Curiosity',
      publishedTime: note.date,
      authors: ['Siham Hadi'],
      images,
    },
    twitter: {
      card: note.image ? 'summary_large_image' : 'summary',
      title: note.title,
      description,
      images,
    },
  };
};

const NotePage = async ({ params }) => {
  const { slug } = await params;
  const note = findNote(slug);
  if (!note) notFound();

  const url = `${NOTES_URL}/${note.slug}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: note.title,
    description: summarize(note.text),
    url,
    mainEntityOfPage: url,
    datePublished: note.date,
    ...(note.image && { image: `${NOTES_URL}${note.image.src}` }),
    author: {
      '@type': 'Person',
      '@id': 'https://sihamhadi.com/#person',
      name: 'Siham Hadi',
      url: 'https://sihamhadi.com',
    },
    isPartOf: { '@type': 'Blog', name: 'Modest Curiosity', url: NOTES_URL },
  };

  return (
    <main className={`brutalist-layout bare notes ${jost.variable}`}>
      <div className="right-column">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <article className="note">
          <a className="back-button" href="/">
            Back
          </a>
          <h2>{note.title}</h2>
          {note.date && <p className="work-role">{formatDate(note.date)}</p>}
          <div
            className="note-body"
            dangerouslySetInnerHTML={{ __html: note.html }}
          />
        </article>
      </div>
    </main>
  );
};

export default NotePage;
