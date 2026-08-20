'use client'

import Link from 'next/link'
import { ArrowLeft, Check, Smartphone } from 'lucide-react'
import { PageShell } from '@/components/JP/page-shell'
import { useCart } from '@/components/JP/cart-provider'
import { money } from '@/lib/catalog'

export default function CheckoutPage() {
  const { lines, total } = useCart()
  if (!lines.length) return <PageShell><section className="empty-commerce-page"><p className="eyebrow">Checkout</p><h1>Your bag is <em>empty.</em></h1><p>Add a piece before continuing to checkout.</p><Link className="primary-button" href="/shop">Shop the edit <ArrowLeft size={16} /></Link></section></PageShell>
  return <PageShell><section className="checkout-page"><p className="eyebrow">Secure checkout · concept flow</p><h1>Make it <em>yours.</em></h1><div className="checkout-grid"><form className="checkout-form" onSubmit={(event) => event.preventDefault()}><label>Full name<input required placeholder="Your name" /></label><label>Phone number<input required type="tel" placeholder="+254 7XX XXX XXX" /></label><label>Delivery address<textarea required rows={3} placeholder="Street, town, county" /></label><fieldset><legend>Payment method</legend><label className="payment-option"><input type="radio" name="payment" defaultChecked /><Smartphone size={18} /><span><strong>M-Pesa</strong><small>We’ll provide an STK-style prompt for your phone.</small></span></label><label className="payment-option"><input type="radio" name="payment" /><span><strong>Bank transfer</strong><small>Receive JP account details after placing the order.</small></span></label></fieldset><button className="primary-button" type="submit"><Check size={16} /> Place order request</button></form><aside className="checkout-summary"><p className="eyebrow">Order summary</p>{lines.map(({ product, quantity }) => <div className="summary-line" key={product.name}><span>{product.name} × {quantity}</span><strong>{money(product.price * quantity)}</strong></div>)}<div className="cart-total"><span>Total</span><strong>{money(total)}</strong></div><p className="payment-note">This is a checkout concept. No payment is processed until JP confirms your order personally.</p></aside></div></section></PageShell>
}
