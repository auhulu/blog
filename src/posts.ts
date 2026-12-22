import { getCollection } from 'astro:content'

export async function getPosts() {
  const posts = await getCollection('posts', ({ data }) =>
    import.meta.env.DEV || (!data.draft && data.date.getTime() <= Date.now())
  )
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
}
