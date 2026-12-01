/** Optimized Unsplash URLs — WebP when available, sized for the slot. */
export function unsplash(
  id: string,
  opts: { w: number; h?: number; q?: number } = { w: 1200 },
) {
  const { w, h, q = 72 } = opts
  const height = h ? `&h=${h}` : ''
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}${height}&q=${q}&fm=webp`
}

export const images = {
  hero: unsplash('photo-1444464666168-49d633b86797', { w: 1600, q: 70 }),
  heroSrcSet: [
    `${unsplash('photo-1444464666168-49d633b86797', { w: 800, q: 68 })} 800w`,
    `${unsplash('photo-1444464666168-49d633b86797', { w: 1200, q: 70 })} 1200w`,
    `${unsplash('photo-1444464666168-49d633b86797', { w: 1600, q: 70 })} 1600w`,
  ].join(', '),
  about: unsplash('photo-1547471080-7cc2caa01a7e', { w: 900, q: 70 }),
  bird: unsplash('photo-1552728089-57bdde30beb3', { w: 1100, q: 70 }),
  conservation: unsplash('photo-1516426122078-c23e76319801', { w: 1400, q: 68 }),
}
