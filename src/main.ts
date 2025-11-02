import '@styles/global.scss';
import { renderPage } from '@shared/page';

renderPage('home', {
  title: 'Welcome to My Work Site',
  description: 'This is a showcase of my professional work and services.',
  sections: [
    {
      title: 'About',
      description: 'Professional portfolio showcasing services and completed projects.',
    },
  ],
});
