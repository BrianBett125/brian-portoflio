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
    expect(screen.getAllByRole('img', { name: 'Maarifa learning homepage.' })).toHaveLength(1);
    expect(screen.getAllByRole('img', { name: 'Polling App homepage.' })).toHaveLength(1);
    expect(container.querySelector('img[src*="maarifa-desktop.webp"]')).toHaveAttribute('loading', 'lazy');
  });

  test('uses an editorial cover when a project has no screenshot', () => {
    const projectWithoutImage = {
      ...projects[0], slug: 'skillup', title: 'SkillUp', category: 'Football training',
      screenshots: undefined,
    };
    render(<ProjectBento projects={[projectWithoutImage]} />);
    expect(screen.getByRole('link', { name: /SkillUp case study/i })).toHaveTextContent('Football training');
    expect(screen.getByText(/overview/)).toBeInTheDocument();
  });

  test('shows the current live deployment preview with an adjacent mismatch note', () => {
    const deployment = {
      ...projects[0],
      slug: 'skillup',
      title: 'SkillUp',
      screenshots: {
        desktop: '/screenshots/skillup-live-deployment-desktop.webp',
        mobile: '/screenshots/skillup-live-deployment-mobile.webp',
        alt: 'SkillUp football-training homepage.',
      },
      liveDemoNote: 'This live deployment serves football training, not the course marketplace in the repository.',
    };
    render(<ProjectBento projects={[deployment]} />);
    expect(screen.getByRole('img', { name: 'SkillUp football-training homepage.' })).toHaveAttribute('src', expect.stringContaining(encodeURIComponent(deployment.screenshots.desktop)));
    expect(screen.getByText(deployment.liveDemoNote)).toBeInTheDocument();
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
