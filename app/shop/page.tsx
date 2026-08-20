import { ProductCard } from '@/components/JP/product-card'
import { PageShell } from '@/components/JP/page-shell'
import { products } from '@/lib/catalog'

export const metadata = { title: 'Shop all | JP — Jasho Pays', description: 'Shop curated jewellery, watches, bracelets, shoes and ornaments from JP.' }
export default function ShopPage() { return <PageShell><section className="shop-page"><div className="shop-intro"><p className="eyebrow">The full edit</p><h1>Shop <em>all.</em></h1><p>Objects of desire, selected for your everyday rituals and unforgettable entrances.</p></div><div className="product-grid shop-grid">{products.map((product) => <ProductCard key={product.name} product={product} />)}</div></section></PageShell> }
