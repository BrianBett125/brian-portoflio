import { render, screen, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom';
import ProjectPage from '../app/projects/[slug]/page';

// The detail page's external repository link is the clickable destination
// visitors use. This proves the project data flows to the rendered href, with
// SkillUp explicitly labeled as a related repository rather than verified source.
const RENDERED_REPO_LINKS: { slug: string; githubLink: string; label: string }[] = [
  { slug: 'polling-app', githubLink: 'https://github.com/BrianBett125/Polling-App', label: 'Source code' },
  { slug: 'maarifa', githubLink: 'https://github.com/BrianBett125/Maarifa', label: 'Source code' },
  { slug: 'skillup', githubLink: 'https://github.com/BrianBett125/skillup', label: 'Related repository' },
  { slug: 'nail-it', githubLink: 'https://github.com/BrianBett125/Nail_It', label: 'Source code' },
  { slug: 'simple-shell', githubLink: 'https://github.com/BrianBett125/simple_shell', label: 'Source code' },
  { slug: 'developer-portfolio', githubLink: 'https://github.com/BrianBett125/brian-portoflio', label: 'Source code' },
];

describe('project detail GitHub link', () => {
  afterEach(cleanup);

  test.each(RENDERED_REPO_LINKS)(
    'renders the correct repository link to $githubLink for the $slug detail page',
    async ({ slug, githubLink, label }) => {
      const ui = await ProjectPage({ params: Promise.resolve({ slug }) });
      render(ui);

      const link = screen.getByRole('link', { name: label });
      expect(link).toHaveAttribute('href', githubLink);

      // GitHub is an external destination: follow the existing new-tab convention.
      expect(link).toHaveAttribute('target', '_blank');
      const rel = link.getAttribute('rel') ?? '';
      expect(rel).toContain('noopener');
      expect(rel).toContain('noreferrer');
    }
  );

  test.each([
    ['nail-it', 'Built with Njenga Mwangi'],
    ['simple-shell', 'Built with Jeremy Muthoga'],
  ])('renders verified team attribution on %s', async (slug, credit) => {
    const ui = await ProjectPage({ params: Promise.resolve({ slug }) });
    render(ui);
    expect(screen.getByText(credit)).toBeInTheDocument();
    expect(screen.getByText('Team project')).toBeInTheDocument();
  });

  test('labels the real SkillUp football-training screenshots and outdated README', async () => {
    const ui = await ProjectPage({ params: Promise.resolve({ slug: 'skillup' }) });
    render(ui);
    expect(screen.getByRole('img', { name: 'SkillUp football-training homepage with a levelled player dashboard, recommended workout, and training actions.' })).toHaveAttribute('src', expect.stringContaining(encodeURIComponent('/screenshots/skillup-live-deployment-desktop.webp')));
    expect(screen.getByRole('img', { name: /on a mobile screen/i })).toHaveAttribute('src', expect.stringContaining(encodeURIComponent('/screenshots/skillup-live-deployment-mobile.webp')));
    expect(screen.getByText(/live product: football training/i)).toBeInTheDocument();
    expect(screen.getByText(/linked GitHub repository currently contains a course-marketplace project/i)).toBeInTheDocument();
  });

  test('shows the mobile screenshot in its own frame on a case-study page', async () => {
    const ui = await ProjectPage({ params: Promise.resolve({ slug: 'maarifa' }) });
    render(ui);
    expect(screen.getByRole('img', { name: /on a mobile screen/i })).toHaveAttribute('src', expect.stringContaining(encodeURIComponent('/screenshots/maarifa-mobile.webp')));
  });

  test('renders previous and next project navigation between case studies', async () => {
    const ui = await ProjectPage({ params: Promise.resolve({ slug: 'skillup' }) });
    render(ui);
    const nav = screen.getByRole('navigation', { name: 'Project navigation' });
    expect(nav).toHaveTextContent('Previous project');
    expect(nav).toHaveTextContent('Maarifa');
    expect(nav).toHaveTextContent('Next project');
    expect(nav).toHaveTextContent('Nail It');
    expect(screen.getByRole('link', { name: /Previous project.*Maarifa/i })).toHaveAttribute('href', '/projects/maarifa');
    expect(screen.getByRole('link', { name: /Next project.*Nail It/i })).toHaveAttribute('href', '/projects/nail-it');
  });
});
