import { jost, scrawl } from '../../lib/fonts';
import { getAllNotes, NOTES_URL } from '../../lib/notes';

const DESCRIPTION = 'Stories and arguments through design and culture.';

export const metadata = {
  title: { absolute: 'Modest Curiosity' },
  description: DESCRIPTION,
  alternates: { canonical: NOTES_URL },
  openGraph: {
    type: 'website',
    url: NOTES_URL,
    title: 'Modest Curiosity',
    siteName: 'Modest Curiosity',
    description: DESCRIPTION,
  },
  twitter: {
    card: 'summary',
    title: 'Modest Curiosity',
    description: DESCRIPTION,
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
            <p>{DESCRIPTION}</p>
          </div>
          <p className="list-heading">Notes</p>
          <ul className="work-list expanded">
            {notes.map((note, index) => (
              <li key={note.slug} style={{ '--i': index }}>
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
