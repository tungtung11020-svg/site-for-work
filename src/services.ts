import '@styles/global.scss';
import { renderPage } from '@shared/page';

renderPage('services', {
  title: 'Services',
  description: 'Delivering tailored design and development services.',
  sections: [
    {
      title: 'Consulting',
      description: 'Helping teams define product vision and technical strategy.',
    },
    {
      title: 'Design',
      description: 'Crafting user-centered interfaces that balance style and usability.',
    },
    {
      title: 'Development',
      description: 'Building modern web applications with scalable architecture.',
    },
  ],
});
