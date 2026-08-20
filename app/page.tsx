import { SiteHeader } from '@/components/JP/site-header'
import { SiteFooter } from '@/components/JP/site-footer'
import { Hero, CategoryGrid, NewArrivals, StoryTeaser } from '@/components/JP/landing-sections'
import { WhatsAppCircle } from '@/components/JP/whatsapp-circle'

export default function Page() {
  return <main className="min-h-screen bg-background text-foreground"><div className="announcement">Complimentary delivery in Mombasa on orders over KSh 10,000</div><SiteHeader /><Hero /><CategoryGrid /><NewArrivals /><StoryTeaser /><WhatsAppCircle /><SiteFooter /></main>
}
