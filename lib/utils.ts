import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number | string): string {
  const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(numAmount)
}

export function formatNumber(num: number | string): string {
  const number = typeof num === 'string' ? parseFloat(num) : num
  return new Intl.NumberFormat('en-US').format(number)
}

export function calculateAverageCost(
  oldQuantity: number,
  oldCost: number,
  newQuantity: number,
  newCost: number
): number {
  const totalQuantity = oldQuantity + newQuantity
  if (totalQuantity === 0) return 0
  
  const totalValue = (oldQuantity * oldCost) + (newQuantity * newCost)
  return totalValue / totalQuantity
}

export function calculateLineTotal(quantity: number, unitPrice: number): number {
  return quantity * unitPrice
}

export function calculateTotal(items: Array<{ lineTotal: number }>): number {
  return items.reduce((sum, item) => sum + item.lineTotal, 0)
}