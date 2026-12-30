// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sitemap from '@astrojs/sitemap';
import starlightLlmsTxt from 'starlight-llms-txt';
import starlightPageActions from 'starlight-page-actions';

/**
 * promptpack.org — Astro + Starlight.
 *
 * THE URLS ARE THE CONTRACT. This is the public specification site, and two
 * classes of URL must not move:
 *
 *   1. /schema/**\/promptpack.schema.json — ten versioned files, referenced
 *      from `$schema` fields in real packs and from 46 files in this repo.
 *      They are an API, not documentation.
 *   2. The 85 routes under /docs/. Inbound links to a specification are
 *      long-lived and expensive to break.
 *
 * Everything odd in this file exists to keep those fixed, so the migration
 * needed no redirects at all:
 *
 *   outDir: 'build'    — deploy.yml uploads ./promptpack-docs/build
 *   publicDir: 'static'— publish-schema.yml writes static/schema/vX/, and CNAME
 *                        and robots.txt already live there
 *
 * The docs collection reads from ./docs (see src/content.config.ts) rather than
 * the Starlight default, so sync-rfcs.js and generate-schema-docs.yml keep
 * writing where they always did.
 */
// Declared once: `site` below needs it, and so does every absolute URL in the
// link-preview tags, which a scraper fetches with no page to resolve against.
const SITE = 'https://promptpack.org';
const OG_ALT = 'PromptPack — the open specification for AI agent behaviour';

export default defineConfig({
  site: SITE,
  outDir: './build',
  publicDir: './static',
  integrations: [
    sitemap(),
    starlight({
      title: 'PromptPack',
      description:
        'An open specification for the behavioural contract of an AI agent: prompts, tools, policies and evaluations in one portable, versioned artefact.',
      // PromptPack's mark is OUTLINE-ONLY, so unlike the solid product tiles it
      // needs a cut per theme — the same pair the deleted Docusaurus navbar
      // used. A single file renders invisible on one of the two grounds.
      logo: {
        light: './src/assets/logo-promptpack-light.svg',
        dark: './src/assets/logo-promptpack-dark.svg',
        alt: 'PromptPack',
      },
      favicon: '/img/logo.svg',
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/AltairaLabs/promptpack-spec' },
      ],
      customCss: [
        '@altairalabs/atlas-tokens/index.css',
        '@altairalabs/brand/starlight-atlas.css',
        // Reserves header height for the family bar strip. The package ships
        // it precisely so this number cannot drift from the bar's own height —
        // family-bar-height.test.ts fails if they disagree.
        '@altairalabs/brand/family-bar-starlight.css',
        './src/styles/site.css',
      ],
      plugins: [
        // /llms.txt, /llms-full.txt and /llms-small.txt for LLMs and coding
        // agents. The archived spec versions are demoted so the current spec
        // comes first in llms-full.txt.
        starlightLlmsTxt({
          description:
            'PromptPack is an open, vendor-neutral JSON specification for packaging the prompts, tools, fragments, workflows, agents, skills, policies and evals of an LLM application into one portable, versioned `.promptpack.json` file that works across providers.',
          details: [
            'The current spec version is v1.9.0. A pack declares its schema with `"$schema": "https://promptpack.org/schema/latest/promptpack.schema.json"`; versioned schemas live at `https://promptpack.org/schema/vX.Y.Z/promptpack.schema.json`. Validate packs against the JSON Schema rather than inferring the format from examples.',
            '',
            'Pages under `/docs/spec/` define the format; `/docs/spec/vX.Y.Z/` pages are superseded versions kept for reference. Every docs page is also served as Markdown at its URL with `.md` appended (for example `/docs/spec/overview.md`).',
          ].join('\n'),
          demote: ['docs/spec/v*/**', 'docs/rfcs/**'],
          optionalLinks: [
            { label: 'JSON Schema (latest)', url: 'https://promptpack.org/schema/latest/promptpack.schema.json', description: 'The machine-readable PromptPack schema' },
            { label: 'PromptKit docs', url: 'https://promptkit.altairalabs.ai/llms.txt', description: 'Go runtime and SDK that loads and runs packs' },
            { label: 'PromptArena and PackC docs', url: 'https://promptarena.altairalabs.ai/llms.txt', description: 'Test packs and compile them from source config' },
            { label: 'Source code', url: 'https://github.com/AltairaLabs/promptpack-spec' },
          ],
        }),
        // Copy-as-Markdown and "Open in ChatGPT/Claude" buttons. Its own .md
        // copier only reads src/content/docs/, and this site's content lives in
        // ./docs, so the per-page Markdown comes from src/pages/[...slug].md.ts.
        // That copier fails the build when its glob matches nothing, which is
        // why src/content/docs/index.md exists: it becomes /index.md, a
        // Markdown front door pointing at llms.txt and the schema.
        // No `baseUrl`: setting it makes this plugin write its own
        // build/llms.txt at build:done, clobbering starlight-llms-txt's.
        starlightPageActions(),
      ],
      components: {
        Header: './src/components/Header.astro',
      },
      // Mirrors sidebars.ts. Slugs carry the `docs/` prefix because the loader
      // adds it — see src/content.config.ts.
      sidebar: [
        { slug: 'docs/getting-started' },
        { slug: 'docs/why-promptpack' },
        { slug: 'docs/regulated-environments' },
        {
          label: 'Specification',
          items: [
            { slug: 'docs/spec/versions' },
            { slug: 'docs/spec/overview' },
            { slug: 'docs/spec/structure' },
            { slug: 'docs/spec/architecture-patterns' },
            { slug: 'docs/spec/examples' },
            { slug: 'docs/spec/file-format' },
            { slug: 'docs/spec/schema-reference' },
            { slug: 'docs/spec/schema-guide' },
            {
              // Superseded versions live here rather than as seven sibling
              // categories beside the current spec pages. Labels drop
              // '(Archived)' since the parent already says it.
              label: 'Archive',
              collapsed: true,
              items: [
                archive('v1.11.0'),
                archive('v1.10.0'),
                archive('v1.9.0'),
                archive('v1.8.1'),
                archive('v1.7.0'),
                archive('v1.6.0'),
                archive('v1.5.1'),
                archive('v1.5.0'),
                archive('v1.4.1'),
                archive('v1.4.0'),
                archive('v1.3.1'),
                archive('v1.3'),
                archive('v1.2', ['overview', 'structure', 'examples', 'file-format', 'schema-reference', 'schema-guide']),
                archive('v1.1', ['overview', 'structure', 'examples', 'file-format', 'schema-reference', 'schema-guide']),
                archive('v1.0', ['overview', 'examples', 'file-format', 'schema-reference', 'schema-guide']),
              ],
            },
          ],
        },
        {
          label: 'Guides',
          items: [
            { slug: 'docs/guides/add-workflow' },
            { slug: 'docs/guides/add-composition' },
            { slug: 'docs/guides/setup-agents' },
            { slug: 'docs/guides/add-skills' },
            { slug: 'docs/guides/add-evals' },
            { slug: 'docs/guides/add-governance' },
          ],
        },
        {
          label: 'Processes',
          items: [
            { slug: 'docs/processes/rfc-process' },
            { slug: 'docs/processes/governance' },
            { slug: 'docs/processes/contributing' },
          ],
        },
        { label: 'RFCs', items: [{ autogenerate: { directory: 'docs/rfcs' } }] },
        {
          label: 'Ecosystem',
          items: [
            { slug: 'docs/ecosystem/promptkit-runtime' },
            { slug: 'docs/ecosystem/arena-testing' },
            { slug: 'docs/ecosystem/integrations' },
            { slug: 'docs/ecosystem/community-tools' },
          ],
        },
        { slug: 'docs/adopters' },
      ],
      head: [
        { tag: 'script', attrs: { type: 'module', src: '/mermaid-init.js' } },
        // The link-preview card. Starlight already emits og:title,
        // og:description and twitter:card per page; what it has no opinion
        // about is the IMAGE, and a summary_large_image card with no image is
        // what Slack renders as a bare line of text.
        //
        // A PNG, not SVG: Slack, LinkedIn and X all decline to rasterise SVG.
        // Absolute, because a scraper resolves this URL with no page to be
        // relative to. Keep this the ONE `head:` key — a second one in this
        // object silently replaces the first.
        //
        // Regenerate from src/assets/og-card.svg:
        //   rsvg-convert -w 1200 -h 630 -o static/og-image.png src/assets/og-card.svg
        { tag: 'meta', attrs: { property: 'og:image', content: `${SITE}/og-image.png` } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: OG_ALT } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: `${SITE}/og-image.png` } },
      ],
    }),
  ],
});

/** One archived spec version. Defaults to the full seven-page set. */
function archive(
  version,
  pages = [
    'overview',
    'structure',
    'architecture-patterns',
    'examples',
    'file-format',
    'schema-reference',
    'schema-guide',
  ],
) {
  return {
    label: version,
    collapsed: true,
    items: pages.map((page) => ({ slug: `docs/spec/${version}/${page}` })),
  };
}
