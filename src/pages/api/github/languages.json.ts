import type { APIRoute } from 'astro'
import { computeLanguageRanking, fetchLanguageStats } from 'lib/githubGraphQL'

export const GET: APIRoute = async () => {
  try {
    const repos = await fetchLanguageStats()
    const ranking = computeLanguageRanking(repos)

    return new Response(JSON.stringify(ranking), {
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 's-maxage=3600, stale-while-revalidate=86400',
      },
    })
  } catch {
    return new Response(JSON.stringify({ error: 'GitHub API error' }), {
      status: 500,
    })
  }
}
