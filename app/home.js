'use client';
import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { current, works } from '../lib/projects';

const shimmer = (w, h) => `
<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${w}" height="${h}" fill="#e6e4dc"/>
</svg>`;

const toBase64 = (str) =>
  typeof window === 'undefined'
    ? Buffer.from(str).toString('base64')
    : window.btoa(str);

const blurDataURL = (w, h) =>
  `data:image/svg+xml;base64,${toBase64(shimmer(w, h))}`;

const slugFromPath = (pathname) =>
  pathname?.match(/^\/projects\/([\w-]+)\/?$/)?.[1] ?? null;

const Home = () => {
  const selectedSlug = slugFromPath(usePathname());
  const selectedWork =
    selectedSlug === current.slug
      ? 'current'
      : works.find((work) => work.slug === selectedSlug) ?? null;
  const [bgOffset, setBgOffset] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const [sheetVisible, setSheetVisible] = useState(!selectedWork);
  const videoRefs = useRef([]);
  const touchedFootage = useRef(false);
  const dragRef = useRef(null);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [email, setEmail] = useState(null);
  const rightColumnRef = useRef(null);

  const setFootage = (playing) => {
    touchedFootage.current = true;
    setSheetVisible(playing);
    videoRefs.current.forEach((video) => {
      if (!video) return;
      if (playing) video.play();
      else video.pause();
    });
  };

  const projectPath = (work) =>
    `/projects/${work === 'current' ? current.slug : work.slug}`;

  const setSelectedWork = (work) => {
    window.history.pushState(null, '', work ? projectPath(work) : '/');
  };

  const handleWorkClick = (e, work) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)
      return;
    e.preventDefault();
    const isOpen = selectedWork === work;
    setSelectedWork(isOpen ? null : work);
    setFootage(false);
    if (!isOpen) scrollToRightColumn();
  };

  // Assembled after load so the address never appears in the HTML scrapers read.
  useEffect(() => {
    setEmail(['siham.hadi', 'live.se'].join('@'));
  }, []);

  useEffect(() => {
    if (!selectedWork) return;
    setFootage(false);
    scrollToRightColumn();
  }, []);

  useEffect(() => {
    if (isMobile) return;
    const timer = setTimeout(() => {
      if (touchedFootage.current) return;
      setSheetVisible(false);
      videoRefs.current.forEach((video) => video && video.pause());
    }, 3000);
    return () => clearTimeout(timer);
  }, [isMobile]);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 600px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key !== 'Escape') return;
      if (lightboxImage) setLightboxImage(null);
      else setFootage(true);
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [lightboxImage]);

  useEffect(() => {
    const colors = { t: '#222', g: '#808080', y: '#d4d4d4' };
    const quilt = ['tgyt', 'ytgy', 'gytg'];
    const flowers = ['   *      ', '    `~*   ', '  ~*      '];
    const patch = '          ';
    let text = '';
    const styles = [];

    quilt.forEach((row, r) => {
      for (let line = 0; line < 3; line++) {
        [...row].forEach((color, col) => {
          text += `%c${r === 1 && col === 1 ? flowers[line] : patch}`;
          styles.push(
            `background:${colors[color]};color:#f2f2f2;padding:3px 0;font-family:monospace`
          );
        });
        text += '%c\n';
        styles.push('');
      }
    });

    console.log(
      `${text}\n%ca cushion I sewed in slöjd class, 2006.`,
      ...styles,
      'font-family:monospace'
    );
    console.log('https://sihamhadi.com/slojd.jpg');
  }, []);

  const BG_LIMIT = 140;
  const clampOffset = (value) => Math.max(-BG_LIMIT, Math.min(BG_LIMIT, value));

  const handleBgPointerDown = (e) => {
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      originX: bgOffset.x,
      originY: bgOffset.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleBgPointerMove = (e) => {
    const drag = dragRef.current;
    if (!drag) return;

    setBgOffset({
      x: clampOffset(drag.originX + (e.clientX - drag.startX)),
      y: clampOffset(drag.originY + (e.clientY - drag.startY)),
    });
  };

  const handleBgPointerUp = (e) => {
    dragRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleBackClick = () => {
    setSelectedWork(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToRightColumn = () => {
    if (rightColumnRef.current) {
      rightColumnRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  };

  return (
    <>
      {!isMobile && (
        <>
          <div
            className="video-background"
            aria-hidden="true"
            onPointerDown={handleBgPointerDown}
            onPointerMove={handleBgPointerMove}
            onPointerUp={handleBgPointerUp}
            onPointerCancel={handleBgPointerUp}
            onDoubleClick={() => setBgOffset({ x: 0, y: 0 })}
          >
            {[1, 2].map((n) => (
              <div key={n} className="video-pane">
                <video
                  ref={(el) => (videoRefs.current[n - 1] = el)}
                  src={`/videos/bg-${n}.mp4`}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  style={{
                    transform: `translate(${bgOffset.x}px, ${bgOffset.y}px) scale(1.3)`,
                  }}
                />
              </div>
            ))}
          </div>
        </>
      )}
      <main className={`brutalist-layout${sheetVisible ? '' : ' bare'}`}>
        {!isMobile && (
          <button
            className="sheet-toggle"
            onClick={() => setFootage(!sheetVisible)}
            aria-label={sheetVisible ? 'Stop the footage' : 'Play the footage'}
            title={sheetVisible ? 'Stop' : 'Play'}
          >
            {sheetVisible ? '\u25a0' : '\u25b6'}
          </button>
        )}
        <div className="left-column">
          <div className="about-section">
            <span className="portrait">
              <Image
                src="/images/siham-hadi.png"
                alt="Portrait of Siham Hadi"
                width={1152}
                height={1877}
                sizes="(max-width: 480px) 100px, 140px"
                loading="eager"
                fetchPriority="high"
              />
            </span>
            <h1>Siham Hadi</h1>
            <p className="greeting">
              <span>Greetings, visitor.</span>
            </p>
            <p>
              I'm drawn to cutting-edge technology, but also to old things. Most
              of my work lives somewhere between the two.
            </p>
            <p>
              I write software and design everything I make, from apps to
              furniture. I'm the founder of{' '}
              <a href="https://rafphia.com">Rafphia</a>, an AI-native antique
              and vintage scout, and I write some of my thoughts on my blog,{' '}
              <a href="https://modestcuriosity.sihamhadi.com">
                Modest Curiosity
              </a>
              .
            </p>
            <p className="contact-row">
              <a href="https://github.com/csobr">GitHub</a>
              <a href={email ? `mailto:${email}` : undefined}>Contact</a>
            </p>
          </div>
          <div className="list-header">
            <p className="list-heading">Projects</p>
          </div>
          <ul className="work-list grid-two">
            <li style={{ '--i': 0 }}>
              <a
                href={projectPath('current')}
                className={`work-item ${
                  selectedWork === 'current' ? 'active' : ''
                }`}
                aria-current={selectedWork === 'current' ? 'page' : undefined}
                onClick={(e) => handleWorkClick(e, 'current')}
              >
                [current] Rafphia
              </a>
              <p className="list-excerpt">
                AI-native antique and vintage scout
              </p>
            </li>
            {works.map((work, index) => (
              <li key={work.id} style={{ '--i': index + 1 }}>
                <a
                  href={projectPath(work)}
                  className={`work-item ${
                    selectedWork?.id === work.id ? 'active' : ''
                  }`}
                  aria-current={
                    selectedWork?.id === work.id ? 'page' : undefined
                  }
                  onClick={(e) => handleWorkClick(e, work)}
                >
                  {selectedWork?.id === work.id ? (
                    <span title="Sunsetted project">🌥️ </span>
                  ) : (
                    ''
                  )}
                  [{work.year}] {work.title}
                </a>
                <p className="list-excerpt">{work.description || work.role}</p>
              </li>
            ))}
          </ul>
          {selectedWork && selectedWork !== 'current' && (
            <div className="spacer">
              <p className="legend">🌥️ = sunsetted</p>
              <p className="legend">
                Side projects = ventures, experiments & musings
              </p>
            </div>
          )}
        </div>

        <div className="right-column" ref={rightColumnRef}>
          {selectedWork === 'current' ? (
            <div className="current-project">
              <button className="back-button" onClick={handleBackClick}>
                Back
              </button>
              <p>AI-native antique and vintage scout</p>
              <p>
                <a
                  href="https://rafphia.com/blog"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Rafphia
                </a>{' '}
                started in 2025 as an AI-first interior design tool.
              </p>
              <p>
                <a
                  href="https://rafphia.sihamhadi.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="demo-link"
                >
                  Rafphia v1
                </a>
              </p>
              <div className="video-embed">
                <iframe
                  src="https://www.youtube-nocookie.com/embed/3TS2YR7w38g"
                  title="Rafphia"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
          ) : (
            <>
              {selectedWork && (
                <div className="work-details">
                  <button className="back-button" onClick={handleBackClick}>
                    Back
                  </button>
                  {selectedWork.role && (
                    <p className="work-role">{selectedWork.role}</p>
                  )}
                  {selectedWork.description && (
                    <p className="work-description">
                      {selectedWork.description}
                    </p>
                  )}
                  {selectedWork.link && (
                    <a
                      href={selectedWork.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="work-link"
                    >
                      {selectedWork.link}
                    </a>
                  )}
                </div>
              )}
              {selectedWork && selectedWork.sections
                ? selectedWork.sections.map((section) => (
                    <div key={section.title} className="work-section">
                      <p className="work-role">
                        {section.title}
                        {section.year && ` · ${section.year}`}
                      </p>
                      {section.description && (
                        <p className="work-description">
                          {section.description}
                        </p>
                      )}
                      <div className="image-grid">
                        {section.images.map((img, index) => (
                          <div
                            key={index}
                            className="image-grid-item detail"
                            onClick={() => setLightboxImage(img)}
                          >
                            <Image
                              src={img}
                              alt={`${selectedWork.title} ${index + 1}`}
                              fill
                              sizes="(max-width: 700px) 50vw, 350px"
                              priority={index === 0}
                              loading={index === 0 ? undefined : 'eager'}
                              placeholder="blur"
                              blurDataURL={blurDataURL(600, 400)}
                              style={{ objectFit: 'cover' }}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  ))
                : selectedWork && (
                    <div className="image-grid">
                      {selectedWork.images.map((img, index) => (
                        <div
                          key={index}
                          className="image-grid-item detail"
                          onClick={() => setLightboxImage(img)}
                        >
                          <Image
                            src={img}
                            alt={`${selectedWork.title} ${index + 1}`}
                            fill
                            sizes="(max-width: 700px) 50vw, 350px"
                            priority={index === 0}
                            loading={index === 0 ? undefined : 'eager'}
                            placeholder="blur"
                            blurDataURL={blurDataURL(600, 400)}
                            style={{ objectFit: 'cover' }}
                          />
                        </div>
                      ))}
                    </div>
                  )}
            </>
          )}
        </div>

        {lightboxImage && (
          <div className="lightbox" onClick={() => setLightboxImage(null)}>
            <button
              className="lightbox-close"
              onClick={() => setLightboxImage(null)}
            >
              &times;
            </button>
            <div className="lightbox-image">
              <Image
                src={lightboxImage}
                alt="Full size"
                fill
                sizes="70vw"
                style={{ objectFit: 'contain' }}
                priority
              />
            </div>
          </div>
        )}
      </main>
      {isMobile && (
        <div className="video-strip" aria-hidden="true">
          {[1, 2].map((n) => (
            <video
              key={n}
              src={`/videos/bg-${n}.mp4`}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
          ))}
        </div>
      )}
    </>
  );
};

export default Home;
