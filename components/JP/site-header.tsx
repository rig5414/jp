'use client'

import Link from 'next/link'
import { Menu, Search, ShoppingBag, X } from 'lucide-react'
import { useState } from 'react'
import { useCart } from '@/components/JP/cart-provider'

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const { count } = useCart()
  return <>
    <header className="site-header">
      <button className="icon-button md-hidden" aria-label="Open menu" onClick={() => setOpen(true)}><Menu size={21} /></button>
      <Link className="brand" href="/"><span>JP</span><small>Jasho Pays</small></Link>
      <nav className="desktop-nav" aria-label="Primary navigation"><Link href="/shop">Shop</Link><Link href="/new-in">New in</Link><Link href="/our-story">Our story</Link></nav>
      <div className="header-actions"><Link className="icon-button" href="/shop" aria-label="Search"><Search size={19} /></Link><Link className="bag-button" href="/cart" aria-label="Shopping bag"><ShoppingBag size={19} /><span>{count}</span></Link></div>
    </header>
    {open && <div className="mobile-menu-backdrop" onClick={() => setOpen(false)}><nav className="mobile-menu" aria-label="Mobile navigation" onClick={(event) => event.stopPropagation()}><button className="menu-close" onClick={() => setOpen(false)} aria-label="Close menu"><X /></button><Link href="/shop" onClick={() => setOpen(false)}>Shop all</Link><Link href="/new-in" onClick={() => setOpen(false)}>New in</Link><Link href="/our-story" onClick={() => setOpen(false)}>Our story</Link><Link href="/cart" onClick={() => setOpen(false)}>Your bag</Link></nav></div>}
  </>
}
