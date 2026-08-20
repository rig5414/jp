'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Heart, ShoppingBag } from 'lucide-react'
import type { Product } from '@/lib/catalog'
import { money, slugify } from '@/lib/catalog'
import { useCart } from '@/components/JP/cart-provider'

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart()
  return (
    <article className="product-card">
      <div className="product-image">
        <Link className="product-image-link" href={`/shop/${slugify(product.name)}`} aria-label={`View ${product.name}`}>
          <Image src={product.image} alt={product.name} fill sizes="(max-width: 768px) 50vw, 33vw" />
        </Link>
        <button className="heart-button" aria-label={`Save ${product.name}`}><Heart size={17} /></button>
        <button className="quick-add" type="button" onClick={() => add(product)} aria-label={`Add ${product.name} to bag`}>Add to bag <ShoppingBag size={13} /></button>
      </div>
      <Link className="product-info" href={`/shop/${slugify(product.name)}`}>
        <p className="product-type">{product.type}</p><h3>{product.name}</h3><p className="product-price">{money(product.price)}</p>
      </Link>
    </article>
  )
}
