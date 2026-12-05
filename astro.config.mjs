// @ts-check
import { defineConfig, passthroughImageService } from 'astro/config';
import starlight from '@astrojs/starlight';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://jakubkozera.github.io',
  base: '/vsc-csharp-dev-tools',
  outDir: './build',
  trailingSlash: 'ignore',
  image: {
    service: passthroughImageService(),
  },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    starlight({
      title: 'C# Dev Tools',
      description:
        'Powerful tools for C# development in VS Code – Solution Explorer, Test Generation, NuGet Management, and more.',
      logo: {
        src: './src/assets/logo.png',
        alt: 'C# Dev Tools',
        replacesTitle: false,
      },
      favicon: '/img/favicon.ico',
      editLink: {
        baseUrl:
          'https://github.com/jakubkozera/vsc-csharp-dev-tools/edit/main/',
      },
      lastUpdated: true,
      pagination: true,
      head: [
        {
          tag: 'meta',
          attrs: { property: 'og:type', content: 'website' },
        },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image',
            content: 'https://jakubkozera.github.io/vsc-csharp-dev-tools/img/og-image.png',
          },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image:width', content: '1200' },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image:height', content: '630' },
        },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image:alt',
            content: 'C# Dev Tools – Free C# and .NET Extension for VS Code, Cursor and VSCodium',
          },
        },
        {
          tag: 'meta',
          attrs: {
            name: 'twitter:card',
            content: 'summary_large_image',
          },
        },
        {
          tag: 'meta',
          attrs: {
            name: 'twitter:image',
            content: 'https://jakubkozera.github.io/vsc-csharp-dev-tools/img/og-image.png',
          },
        },
        {
          tag: 'meta',
          attrs: { name: 'theme-color', content: '#0b0d0e' },
        },
      ],
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/jakubkozera/vsc-csharp-dev-tools',
        },
        {
          icon: 'external',
          label: 'jakubkozera.dev',
          href: 'https://jakubkozera.dev',
        },
      ],
      customCss: ['./src/tailwind.css', './src/styles/custom.css'],
      components: {
        Head: './src/components/Head.astro',
        SiteTitle: './src/components/SiteTitle.astro',
        PageTitle: './src/components/PageTitle.astro',
        SocialIcons: './src/components/SocialIcons.astro',
      },
      sidebar: [
        {
          label: 'Getting Started',
          autogenerate: { directory: 'getting-started' },
        },
        {
          label: 'Solution Explorer',
          autogenerate: { directory: 'solution-explorer' },
        },
        {
          label: 'NuGet Package Management',
          autogenerate: { directory: 'nuget-management' },
        },
        {
          label: 'File Templates & Quick File Creation',
          autogenerate: { directory: 'file-templates' },
        },
        {
          label: 'Testing Integration',
          autogenerate: { directory: 'testing-integration' },
        },
        {
          label: 'C# Support',
          autogenerate: { directory: 'code-navigation' },
        },
        {
          label: 'Blazor & Razor',
          autogenerate: { directory: 'blazor-razor' },
        },
        {
          label: 'Source Control',
          autogenerate: { directory: 'source-control' },
        },
        {
          label: 'Tools',
          autogenerate: { directory: 'tools' },
        },
        {
          label: 'AI Agents and MCP',
          autogenerate: { directory: 'ai-agents' },
        },
        {
          label: 'Configuration',
          autogenerate: { directory: 'configuration' },
        },
        {
          label: 'Advanced',
          autogenerate: { directory: 'advanced' },
        },
        {
          label: 'Feedback',
          link: '/feedback',
        },
      ],
    }),
    react(),
    sitemap(),
  ],
});
