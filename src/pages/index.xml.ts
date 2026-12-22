import rss from '@astrojs/rss'
import type { APIContext } from 'astro'
import { getPosts } from '../posts'

export async function GET({ site }: APIContext) {
  const posts = await getPosts()
  return rss({
    site: site!,
    title: 'nwnwn',
    description: 'nwnwn の記事',
    customData: '<language>ja</language>',
    items: posts.map(({ id, data, rendered }) => ({
      title: data.title,
      link: `/posts/${id}/`,
      pubDate: data.date,
      description: rendered?.html,
    })),
  })
}
