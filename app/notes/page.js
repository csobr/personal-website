import { jost, scrawl } from '../../lib/fonts';
import { getAllNotes, NOTES_URL } from '../../lib/notes';

export const metadata = {
  title: { absolute: 'Modest Curiosity' },
  description: 'Notes on design, taste, objects and making.',
  alternates: { canonical: NOTES_URL },
  openGraph: {
    type: 'website',
    url: NOTES_URL,
    title: 'Modest Curiosity',
    siteName: 'Modest Curiosity',
    description: 'Notes on design, taste, objects and making.',
  },
  twitter: {
    card: 'summary',
    title: 'Modest Curiosity',
    description: 'Notes on design, taste, objects and making.',
    images: [],
  },
};

const NotesIndex = () => {
  const notes = getAllNotes();

  return (
    <div className={`notes-frame ${scrawl.variable}`}>
      <p className="notes-scrawl" aria-hidden="true">
        {notes.map((note) => note.text).join(' ')}
      </p>
      <main className={`brutalist-layout bare notes ${jost.variable}`}>
        <div className="left-column">
          <div className="about-section">
            <h1>Modest Curiosity</h1>
          </div>
          <p className="list-heading">Notes</p>
          <ul className="work-list expanded">
            {notes.map((note) => (
              <li key={note.slug}>
                <a className="work-item note-item" href={`/${note.slug}`}>
                  {note.image ? (
                    <img className="note-thumb" src={note.image.src} alt="" />
                  ) : (
                    <span className="note-thumb" />
                  )}
                  <span>
                    [{note.date}] {note.title}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
};

export default NotesIndex;
