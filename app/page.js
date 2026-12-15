import Home from './home';

const SITE_URL = 'https://sihamhadi.com';

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: 'Siham Hadi',
      givenName: 'Siham',
      familyName: 'Hadi',
      url: SITE_URL,
      image: `${SITE_URL}/images/siham-hadi.png`,
      jobTitle: ['Software Developer', 'UI/UX Designer', 'Frontend Developer'],
      description:
        'Siham Hadi is a Software Developer and Designer specializing in frontend development, UI/UX design, and full-stack applications. Experienced in JavaScript, React, and Next.js.',
      knowsAbout: [
        'JavaScript',
        'React',
        'Next.js',
        'Frontend Development',
        'UI/UX Design',
        'Web Development',
        'Full Stack Development',
        'Web Design',
      ],
      worksFor: {
        '@type': 'Organization',
        name: 'Rafphia',
        url: 'https://rafphia.com',
        founder: { '@id': `${SITE_URL}/#person` },
      },
      sameAs: [
        'https://github.com/csobr',
        'https://www.linkedin.com/in/sihamhadi/',
        'https://modestcuriosity.sihamhadi.com',
      ],
      nationality: 'SE',
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'Siham Hadi',
      description:
        'Official website of Siham Hadi, Software Developer and Designer showcasing web applications, UI/UX design projects, and creative work.',
      inLanguage: 'en-US',
      publisher: { '@id': `${SITE_URL}/#person` },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: 'Siham Hadi',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      mainEntity: { '@id': `${SITE_URL}/#person` },
    },
  ],
};

const Page = () => (
  <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
    <Home />
  </>
);

export default Page;
