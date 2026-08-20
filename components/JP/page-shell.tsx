import { SiteHeader } from './site-header'
import { SiteFooter } from './site-footer'

export function PageShell({ children }: { children: React.ReactNode }) { return <main className="min-h-screen bg-background text-foreground"><div className="announcement">Complimentary delivery in Mombasa on orders over KSh 10,000</div><SiteHeader />{children}<SiteFooter /></main> }
