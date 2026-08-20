'use client'

import Link from 'next/link'
import { ArrowLeft, Minus, Plus, ShoppingBag } from 'lucide-react'
import { useCart } from '@/components/JP/cart-provider'
import { money } from '@/lib/catalog'
import { PageShell } from '@/components/JP/page-shell'

export default function CartPage() {
  const { lines, count, total, add, remove } = useCart()
  if (!lines.length) return <PageShell><section className="empty-commerce-page"><div className="empty-commerce-art"><ShoppingBag size={32} /></div><p className="eyebrow">Your selection</p><h1>Your <em>bag.</em></h1><p>Your bag is ready for something beautiful. Add a piece from the JP edit to begin your order.</p><Link className="primary-button" href="/shop">Continue shopping <ArrowLeft size={16} /></Link></section></PageShell>
  return <PageShell><section className="cart-page"><p className="eyebrow">Your selection · {count} pieces</p><h1>Your <em>bag.</em></h1><div className="cart-lines">{lines.map(({ product, quantity }) => <article className="cart-line" key={product.name}><img src={product.image} alt={product.name} /><div><p className="product-type">{product.type}</p><h2>{product.name}</h2><p>{money(product.price)}</p><div className="quantity-controls"><button type="button" onClick={() => remove(product.name)} aria-label={`Remove one ${product.name}`}><Minus size={14} /></button><span>{quantity}</span><button type="button" onClick={() => add(product)} aria-label={`Add one ${product.name}`}><Plus size={14} /></button></div></div></article>)}</div><div className="cart-total"><span>Total</span><strong>{money(total)}</strong></div><Link className="primary-button" href="/checkout">Continue to checkout <ArrowLeft size={16} /></Link></section></PageShell>
}
