import '@styles/global.scss';
import { renderPage } from '@shared/page';

renderPage('works', {
  title: 'Works',
  description: 'Recent projects and achievements.',
  sections: [
    {
      title: 'Project Alpha',
      description: 'E-commerce platform redesign with focus on mobile experience.',
    },
    {
      title: 'Project Beta',
      description: 'Dashboard application for real-time analytics and reporting.',
    },
    {
      title: 'Project Gamma',
      description: 'Multi-platform component library built with Vite and TypeScript.',
    },
  ],
});
