export type Product = {
  name: string
  type: string
  category: string
  price: number
  image: string
  description: string
}

export const categories = [
  { name: 'Necklaces', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=88' },
  { name: 'Watches', image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=88' },
  { name: 'Bracelets', image: 'https://images.unsplash.com/photo-1619119069152-a2b331eb392a?auto=format&fit=crop&w=900&q=88' },
  { name: 'Shoes', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=88' },
  { name: 'Ornaments', image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=88' },
]

export const products: Product[] = [
  ['Sculpted Halo Necklace','Jewellery · 18K Gold','Necklaces',12500,'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=800&q=85','A luminous everyday piece with a sculpted profile designed to sit close to the collarbone.'],
  ['Solstice Pendant','Jewellery · Gold Plated','Necklaces',9800,'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=85','A warm pendant with a clean geometric profile and an easy day-to-night finish.'],
  ['Aurelia Chain','Jewellery · 18K Gold','Necklaces',15400,'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=85','A refined link chain that layers beautifully or holds its own as a signature piece.'],
  ['Noir Chronograph','Timepiece · Black Steel','Watches',28000,'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=85','A considered black steel timepiece with a precise chronograph face and quiet presence.'],
  ['Meridian Automatic','Timepiece · Stainless Steel','Watches',31500,'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=800&q=85','A polished automatic watch with a crisp dial built for daily rituals.'],
  ['Luna Cuff','Jewellery · Gold Vermeil','Bracelets',8900,'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=800&q=85','The Luna Cuff wraps the wrist in warm gold vermeil with a bold curved silhouette.'],
  ['Soleil Tennis Bracelet','Jewellery · Gold Vermeil','Bracelets',16900,'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=85','A refined row of light-catching stones made for layering or making a single statement.'],
  ['Atelier Runner','Footwear · Leather','Shoes',22000,'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=85','A low-profile designer runner with a sculptural sole and soft leather finish.'],
  ['Monaco Loafer','Footwear · Leather','Shoes',24800,'https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=800&q=85','A sleek leather loafer with a polished profile for elevated everyday dressing.'],
  ['Signet No. 01','Jewellery · Sterling Silver','Ornaments',6500,'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=85','A modern signet with enough weight to become part of your daily uniform.'],
  ['Amani Drop Earrings','Jewellery · Gold Vermeil','Ornaments',8300,'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=85','Sculpted drops with a subtle swing, made for evenings and celebrations.'],
  ['Obsidian Tray','Object · Stoneware','Ornaments',9200,'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=800&q=85','A dark stoneware tray for keys, jewellery, and small rituals of arrival.'],
].map(([name,type,category,price,image,description]) => ({ name, type, category, price: Number(price), image, description } as Product))

export const money = (value: number) => `KSh ${value.toLocaleString()}`
export const getProduct = (name: string) => products.find((product) => product.name.toLowerCase().replaceAll(' ', '-') === name)
export const slugify = (name: string) => name.toLowerCase().replaceAll(' ', '-')
