export const current = {
  slug: 'rafphia',
  title: 'Rafphia',
  description: 'Intelligent antique and vintage scout',
};

export const works = [
  {
    id: 1,
    slug: 'coated',
    year: '2023',
    title: 'Coated',
    thumbnail: '/images/coated/product-shot.jpg',
    images: [
      '/images/coated/product-shot.jpg',
      '/images/coated/coated-social.jpg',
      '/images/coated/coated-interior-sketch.jpg',
    ],
    description: 'Coated AI native platform for creating beautiful interiors.',
    role: 'Design & Development',
    link: 'https://coated-sihams-projects-d254c308.vercel.app',
  },
  {
    id: 2,
    slug: 'factor',
    year: '2022',
    title: 'Factor',
    thumbnail: '/images/factor/Overview.png',
    images: ['/images/factor/Overview.png'],
    description:
      'Financial water risk assessment in real-time. Data-driven insights for environmental impact.',
    role: 'Design & Development',
    link: null,
  },
  {
    id: 3,
    slug: 'ani',
    year: '2020',
    title: 'Ani',
    thumbnail: '/images/ani/ani.jpg',
    images: ['/images/ani/ani.jpg'],
    description:
      'Ani is a website for teens to learn about their amazing brain. Educational and engaging.',
    role: 'Design & Development',
    link: 'https://ani.sihamhadi.com/',
  },
  {
    id: 4,
    slug: 'daie',
    year: '2020',
    title: 'Daie',
    thumbnail: '/images/daie/home.jpg',
    images: [
      '/images/daie/home.jpg',
      '/images/daie/chat-view.jpg',
      '/images/daie/search.jpg',
    ],
    description:
      'A community app. Think gig app for your neighborhood. Connecting people locally.',
    role: 'Design & Development',
    link: null,
  },
  {
    id: 5,
    slug: 'unit',
    year: '2018',
    title: 'Unit',
    thumbnail: '/images/unit/unit1.png',
    images: [
      '/images/unit/unit1.png',
      '/images/unit/unit2.jpg',
      '/images/unit/unit3.jpg',
    ],
    description:
      'A fashion rental marketplace where local businesses rent out their products.',
    role: 'Design & Development',
    link: null,
  },
  {
    id: 6,
    slug: 'wore',
    year: '2017',
    title: 'Wore',
    thumbnail: '/images/wore/wore9.jpg',
    images: [
      '/images/wore/wore9.jpg',
      '/images/wore/wore8.jpg',
      '/images/wore/wore1.jpg',
      '/images/wore/wore2.jpg',
      '/images/wore/wore4.jpg',
      '/images/wore/wore6.jpg',
    ],
    description:
      'Curated fashion from the high street brands. Personal styling made accessible.',
    role: 'Design & Development',
    link: null,
  },
  {
    id: 7,
    slug: 'furniture',
    year: '2016',
    title: 'Furniture',
    thumbnail: '/images/furniture/rafphia-sinehuette--tied.png',
    role: 'Design & 3D Visualization',
    link: null,
    sections: [
      {
        title: 'Rafphia + Siham',
        year: '2026',
        description:
          'The Sinehuette series, a set of bedside and side tables designed and visualized with Rafphia.',
        images: [
          '/images/furniture/rafphia-sinehuette--tied.png',
          '/images/furniture/rafphia-sinehuette-gallery.png',
          '/images/furniture/rafphia-sinehuette-bedroom.png',
          '/images/furniture/rafphia-sinehuette-bedside-lake.png',
          '/images/furniture/rafphia-sinehuette-bedside-plaid.png',
          '/images/furniture/rafphia-sinehuette-monitor.png',
        ],
      },
      {
        title: '3D Visualization',
        year: '2016',
        description:
          'Furniture concepts modelled and rendered in 3D, exploring form, material and light.',
        images: [
          '/images/furniture/srh11.jpg',
          '/images/furniture/srh12.jpg',
          '/images/furniture/srh1.jpg',
          '/images/furniture/srh2.png',
          '/images/furniture/srh4.jpg',
          '/images/furniture/srh5.jpg',
          '/images/furniture/srh6.jpg',
          '/images/furniture/srh10.jpg',
        ],
      },
    ],
  },
];

export const findProject = (slug) =>
  slug === current.slug ? current : works.find((work) => work.slug === slug);

export const allProjects = () => [current, ...works];
