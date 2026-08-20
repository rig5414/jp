import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap { const base = 'https://jashopays.com'; return ['', '/shop', '/new-in', '/our-story', '/help/delivery-returns', '/contact'].map((path) => ({ url: `${base}${path}`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: path === '' ? 1 : 0.8 })) }
