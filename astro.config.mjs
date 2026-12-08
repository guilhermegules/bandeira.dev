import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { SIDEBAR_CONFIG } from './src/lib/sidebar.ts';

export default defineConfig({
  integrations: [
    starlight({
      title: 'Bandeira',
      description:
        'Projeto aberto para aumentar a exposição de informações e cursos gratuitos de Computação disponíveis online, com guias de acompanhamento em Português.',
      defaultLocale: 'root',
      locales: {
        root: {
          label: 'Português',
          lang: 'pt-BR',
        },
      },
      logo: {
        src: './src/assets/bandeira.jpeg',
        alt: 'Bandeira',
      },
      favicon: '/favicon.jpeg',
      customCss: ['./src/styles/custom.css'],
      sidebar: SIDEBAR_CONFIG,
    }),
  ],
});
