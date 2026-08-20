import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react'
import { notFound } from 'next/navigation'
import { PageShell } from '@/components/JP/page-shell'
import { getProduct, products, money } from '@/lib/catalog'

export function generateStaticParams() { return products.map((product) => ({ slug: product.name.toLowerCase().replaceAll(' ', '-') })) }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const product = getProduct((await params).slug)
  return product ? { title: product.name, description: product.description } : { title: 'Piece not found' }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const product = getProduct((await params).slug)
  if (!product) notFound()
  return <PageShell><section className="product-detail"><Link className="back-link" href="/shop"><ArrowLeft size={15} /> Back to shop</Link><div className="detail-grid"><div className="detail-image"><Image src={product.image} alt={product.name} fill sizes="(max-width: 700px) 100vw, 55vw" priority /></div><div className="detail-copy"><p className="eyebrow">{product.type}</p><h1>{product.name}</h1><p className="detail-price">{money(product.price)}</p><p className="detail-description">{product.description}</p><p className="detail-note"><ShieldCheck size={15} /> Complimentary delivery in Mombasa over KSh 10,000</p><Link className="primary-button" href="/contact">Enquire about this piece <ArrowRight size={16} /></Link></div></div></section></PageShell>
}
