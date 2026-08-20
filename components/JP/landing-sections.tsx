import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ChevronRight, Sparkles } from 'lucide-react'
import { categories, products } from '@/lib/catalog'
import { ProductCard } from './product-card'

export function Hero() { return <section className="hero hero-background"><div className="hero-overlay" /><div className="hero-copy"><p className="eyebrow"><Sparkles size={14} /> Modern heirlooms, made to be noticed</p><h1>Wear your<br /><em>signature.</em></h1><p className="hero-text">Curated jewellery and objects for the beautifully unapologetic.</p><Link className="primary-button" href="/shop">Explore the collection <ArrowRight size={16} /></Link></div><div className="hero-stamp">JP <span>EST. 2020</span></div></section> }

export function CategoryGrid() { return <section className="section categories-section"><div className="section-heading"><div><p className="eyebrow">Find your form</p><h2>Shop by category</h2></div><Link className="text-link" href="/shop">View all <ChevronRight size={16} /></Link></div><div className="category-grid">{categories.map((category) => <Link className="category-card" href={`/shop?category=${category.name}`} key={category.name}><Image src={category.image} alt={category.name} fill sizes="(max-width: 768px) 50vw, 20vw" /><div><span>{category.name}</span><ArrowRight size={15} /></div></Link>)}</div></section> }

export function NewArrivals() { return <section className="section new-section"><div className="section-heading"><div><p className="eyebrow">The latest edit</p><h2>New arrivals</h2></div><Link className="text-link" href="/new-in">Shop new in <ChevronRight size={16} /></Link></div><div className="product-grid">{products.slice(0, 3).map((product) => <ProductCard key={product.name} product={product} />)}</div></section> }

export function StoryTeaser() { return <section className="story-section"><div><p className="eyebrow">The JP point of view</p><h2>Details that<br /><em>stay with you.</em></h2></div><div className="story-copy"><p>Jasho Pays is a study in considered contrast — golden light against black, the bold beside the understated, and pieces that become unmistakably yours.</p><Link className="text-link" href="/our-story">Read our story <ArrowRight size={16} /></Link></div></section> }
