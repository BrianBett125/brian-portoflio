import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ProjectBento from '../components/ProjectBento';
import type { Project } from '../lib/projects';
import styles from '../components/ProjectBento.module.css';

// ProjectBento tracks clicks through next-plausible's usePlausible hook.
jest.mock('next-plausible', () => ({
  usePlausible: () => jest.fn(),
}));

const projects: Project[] = [
  {
    slug: 'maarifa',
    title: 'Maarifa',
    description: 'Turns scattered study notes into a structured knowledge base',
    problem: 'Knowledge is lost when it is never written down.',
    techStack: ['Python', 'Django', 'PostgreSQL'],
    whyThisStack: [],
    solution: 'Capture and organize learning notes.',
    impact: 'A searchable learning record.',
    architecture: ['Django application organized around topics.'],
    category: 'Learning system',
    screenshots: {
      desktop: '/screenshots/maarifa-desktop.webp',
      mobile: '/screenshots/maarifa-mobile.webp',
      alt: 'Maarifa learning homepage.',
    },
  },
  {
    slug: 'polling-app',
    title: 'Polling App',
    description: 'Collapses the gap between question and feedback',
    problem: 'Feedback arrives too slowly to be useful.',
    techStack: ['Next.js', 'TypeScript', 'Supabase'],
    whyThisStack: [],
    solution: 'Real-time feedback.',
    impact: 'Faster feedback loops.',
    architecture: ['Next.js application.'],
    category: 'Real-time platform',
    screenshots: {
      desktop: '/screenshots/polling-app-desktop.webp',
      mobile: '/screenshots/polling-app-mobile.webp',
      alt: 'Polling App homepage.',
    },
  },
];

describe('ProjectBento', () => {
  test('renders every project title as a case-study link', () => {
    render(<ProjectBento projects={projects} />);
    expect(screen.getByRole('link', { name: /Maarifa case study/ })).toHaveAttribute(
      'href',
      '/projects/maarifa'
    );
    expect(screen.getByRole('link', { name: /Polling App case study/ })).toHaveAttribute(
      'href',
      '/projects/polling-app'
    );
  });

  test('renders tech-stack pills for each project', () => {
    render(<ProjectBento projects={projects} />);
    expect(screen.getByText('Django')).toBeInTheDocument();
    expect(screen.getByText('Supabase')).toBeInTheDocument();
  });

  test('renders desktop and mobile screenshots with descriptive alt text', () => {
    const { container } = render(<ProjectBento projects={projects} />);
    expect(screen.getAllByRole('img', { name: 'Maarifa learning homepage.' })).toHaveLength(2);
    expect(screen.getAllByRole('img', { name: 'Polling App homepage.' })).toHaveLength(2);
    expect(container.querySelector('img[src="/screenshots/maarifa-mobile.webp"]')).toHaveAttribute('loading', 'lazy');
  });

  test('promotes the first card to the feature span when featured', () => {
    const { container } = render(<ProjectBento projects={projects} featured />);
    const featureLink = container.querySelector('a[href="/projects/maarifa"]');
    expect(featureLink?.className).toContain(styles.featured);
  });

  test('does not add the feature span when not featured', () => {
    const { container } = render(<ProjectBento projects={projects} />);
    const firstLink = container.querySelector('a[href="/projects/maarifa"]');
    expect(firstLink?.className).not.toContain(styles.featured);
  });
});
