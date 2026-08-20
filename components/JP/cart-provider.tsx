'use client'

import { createContext, useContext, useMemo, useState } from 'react'
import type { Product } from '@/lib/catalog'

type CartLine = { product: Product; quantity: number }
type CartContextValue = { lines: CartLine[]; count: number; total: number; add: (product: Product) => void; remove: (name: string) => void; clear: () => void }

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([])
  const value = useMemo(() => ({
    lines,
    count: lines.reduce((sum, line) => sum + line.quantity, 0),
    total: lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0),
    add: (product: Product) => setLines((current) => {
      const found = current.find((line) => line.product.name === product.name)
      if (found) return current.map((line) => line.product.name === product.name ? { ...line, quantity: line.quantity + 1 } : line)
      return [...current, { product, quantity: 1 }]
    }),
    remove: (name: string) => setLines((current) => current.flatMap((line) => line.product.name === name ? (line.quantity > 1 ? [{ ...line, quantity: line.quantity - 1 }] : []) : [line])),
    clear: () => setLines([]),
  }), [lines])
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within CartProvider')
  return context
}
