import { ProductCard } from '@/components/JP/product-card'
import { PageShell } from '@/components/JP/page-shell'
import { products } from '@/lib/catalog'

export const metadata = { title: 'New in | JP — Jasho Pays', description: 'Discover the newest JP jewellery, watches and considered objects.' }
export default function NewInPage() { return <PageShell><section className="shop-page"><div className="shop-intro"><p className="eyebrow">Just arrived</p><h1>New <em>in.</em></h1><p>The latest pieces to enter the JP edit, chosen for the season ahead.</p></div><div className="product-grid shop-grid">{products.slice(0, 8).map((product) => <ProductCard key={product.name} product={product} />)}</div></section></PageShell> }
