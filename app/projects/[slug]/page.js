import { notFound } from 'next/navigation';
import Home from '../../home';
import { allProjects, findProject } from '../../../lib/projects';

const SITE_URL = 'https://sihamhadi.com';

export const dynamicParams = false;

export const generateStaticParams = () =>
  allProjects().map((project) => ({ slug: project.slug }));

export const generateMetadata = async ({ params }) => {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) return {};

  const url = `${SITE_URL}/projects/${project.slug}`;
  const description = project.description || project.role;
  const images = project.thumbnail
    ? [{ url: project.thumbnail, alt: project.title }]
    : undefined;

  return {
    title: project.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      url,
      title: `${project.title} | Siham Hadi`,
      description,
      siteName: 'Siham Hadi',
      ...(images && { images }),
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} | Siham Hadi`,
      description,
      ...(images && { images }),
    },
  };
};

const ProjectPage = async ({ params }) => {
  const { slug } = await params;
  if (!findProject(slug)) notFound();

  return <Home />;
};

export default ProjectPage;
