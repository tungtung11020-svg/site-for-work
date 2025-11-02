import { createFooter, createHeader } from './layout';

type PageKey = 'home' | 'services' | 'works';

type Section = {
  title: string;
  description: string;
};

type PageContent = {
  title: string;
  description: string;
  sections: Section[];
};

const SITE_TITLE = 'Site for Work';

const getSectionsMarkup = (sections: Section[]): string =>
  sections
    .map(
      (section) => `
        <div class="section-card">
          <h2>${section.title}</h2>
          <p>${section.description}</p>
        </div>
      `,
    )
    .join('');

export const renderPage = (currentPage: PageKey, content: PageContent): void => {
  const root = document.querySelector<HTMLDivElement>('#app');

  if (!root) {
    throw new Error('Application root element "#app" was not found.');
  }

  document.title = `${SITE_TITLE} — ${content.title}`;

  root.innerHTML = `
    <div class="site-card">
      ${createHeader(currentPage)}
      <main>
        <header>
          <h1>${content.title}</h1>
          <p>${content.description}</p>
        </header>
        <div class="section-grid">
          ${getSectionsMarkup(content.sections)}
        </div>
      </main>
      ${createFooter()}
    </div>
  `;
};
