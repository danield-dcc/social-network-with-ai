// Aceita watch?v=ID, youtu.be/ID, /shorts/ID, /embed/ID e /live/ID
export function extractYoutubeId(url: string): string {
  const { hostname, searchParams, pathname } = new URL(url)

  const id =
    hostname === 'youtu.be'
      ? pathname.split('/')[1]
      : (searchParams.get('v') ?? pathname.match(/^\/(?:shorts|embed|live)\/([^/]+)/)?.[1])

  return id ?? ''
}
