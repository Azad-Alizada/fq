import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { logSalePost } from '@/lib/audit'
import { calculateAverageCost } from '@/lib/utils'

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const sale = await prisma.sale.findUnique({
      where: { id: params.id },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    })

    if (!sale) {
      return NextResponse.json(
        { error: 'Sale not found' },
        { status: 404 }
      )
    }

    if (sale.status !== 'DRAFT') {
      return NextResponse.json(
        { error: 'Sale is not in draft status' },
        { status: 400 }
      )
    }

    // Update stock and calculate COGS
    for (const item of sale.items) {
      const stockLot = await prisma.stockLot.findUnique({
        where: {
          productId_warehouseId: {
            productId: item.productId,
            warehouseId: item.warehouseId,
          },
        },
      })

      if (!stockLot) {
        return NextResponse.json(
          { error: `No stock found for product ${item.product.name} in selected warehouse` },
          { status: 400 }
        )
      }

      if (stockLot.quantity < item.quantity) {
        return NextResponse.json(
          { error: `Insufficient stock for product ${item.product.name}. Available: ${stockLot.quantity}, Required: ${item.quantity}` },
          { status: 400 }
        )
      }

      // Calculate COGS using current average cost
      const cogs = item.quantity * Number(stockLot.avgCost)

      // Update stock lot
      await prisma.stockLot.update({
        where: {
          productId_warehouseId: {
            productId: item.productId,
            warehouseId: item.warehouseId,
          },
        },
        data: {
          quantity: stockLot.quantity - item.quantity,
        },
      })

      // Update sale item with COGS
      await prisma.saleItem.update({
        where: { id: item.id },
        data: { cogs },
      })
    }

    // Update sale status
    const updatedSale = await prisma.sale.update({
      where: { id: params.id },
      data: { status: 'POSTED' },
      include: {
        customer: true,
        warehouse: true,
        items: {
          include: {
            product: true,
          },
        },
      },
    })

    await logSalePost(sale.id)

    return NextResponse.json(updatedSale)
  } catch (error) {
    console.error('Error posting sale:', error)
    return NextResponse.json(
      { error: 'Failed to post sale' },
      { status: 500 }
    )
  }
}