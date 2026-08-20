import Link from 'next/link'

export function SiteFooter() {
  return <footer id="footer"><div className="footer-brand"><Link className="brand" href="/"><span>JP</span><small>Jasho Pays</small></Link><p>Objects of desire, made for now.</p></div><div className="footer-links"><div><p>Explore</p><Link href="/shop">Shop all</Link><Link href="/new-in">New arrivals</Link><Link href="/our-story">Our story</Link></div><div><p>Help</p><Link href="/help/delivery-returns">Delivery & returns</Link><Link href="/contact">Contact us</Link><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a></div></div><small className="copyright">© 2026 Jasho Pays. All rights reserved.</small></footer>
}
