import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { AUTHORS, SITE } from '../data/site';

export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog')).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  const articles = posts
    .map(
      (post) =>
        `- [${post.data.title}](${SITE.url}/blog/${post.data.slug}/): ${post.data.description}`
    )
    .join('\n');

  const body = `# ${SITE.organizationName}

> Glasgow Research publishes practical, evidence-led UX and market research guides for B2B SaaS product teams.

- Author: ${AUTHORS.vadim.name}
- Blog: ${SITE.url}/blog/
- About: ${SITE.url}/about/

## Services

- [Services overview](https://glasgow.works/services/): Customer and market research for B2B SaaS teams.
- [Market validation](https://glasgow.works/services/market-validation/): Test demand before entering the US or Europe.
- [Jobs-to-Be-Done research](https://glasgow.works/services/jtbd-research/): JTBD interviews for B2B SaaS.
- [Customer discovery](https://glasgow.works/services/customer-discovery/): Interviews for product and market decisions.
- [Dedicated research team](https://glasgow.works/services/research-team/): EUR 4,500 per month.
- [Book a 30-minute intro call](https://glasgow.works/?utm_source=blog-llms-txt#book): Opens the booking calendar on glasgow.works.

## Articles

${articles}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
};
