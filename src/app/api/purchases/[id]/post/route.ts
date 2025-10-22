import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { logPurchasePost } from '@/lib/audit'
import { calculateAverageCost } from '@/lib/utils'

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const purchase = await prisma.purchase.findUnique({
      where: { id: params.id },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    })

    if (!purchase) {
      return NextResponse.json(
        { error: 'Purchase not found' },
        { status: 404 }
      )
    }

    if (purchase.status !== 'DRAFT') {
      return NextResponse.json(
        { error: 'Purchase is not in draft status' },
        { status: 400 }
      )
    }

    // Update stock and calculate average cost
    for (const item of purchase.items) {
      const stockLot = await prisma.stockLot.findUnique({
        where: {
          productId_warehouseId: {
            productId: item.productId,
            warehouseId: item.warehouseId,
          },
        },
      })

      if (stockLot) {
        // Update existing stock lot
        const newQuantity = Number(stockLot.quantity) + Number(item.quantity)
        const newAvgCost = calculateAverageCost(
          Number(stockLot.quantity),
          Number(stockLot.avgCost),
          Number(item.quantity),
          Number(item.unitPrice)
        )

        await prisma.stockLot.update({
          where: {
            productId_warehouseId: {
              productId: item.productId,
              warehouseId: item.warehouseId,
            },
          },
          data: {
            quantity: newQuantity,
            avgCost: newAvgCost,
          },
        })
      } else {
        // Create new stock lot
        await prisma.stockLot.create({
          data: {
            productId: item.productId,
            warehouseId: item.warehouseId,
            quantity: item.quantity,
            avgCost: item.unitPrice,
          },
        })
      }

      // Update product cost
      await prisma.product.update({
        where: { id: item.productId },
        data: { cost: item.unitPrice },
      })
    }

    // Update purchase status
    const updatedPurchase = await prisma.purchase.update({
      where: { id: params.id },
      data: { status: 'POSTED' },
      include: {
        supplier: true,
        warehouse: true,
        items: {
          include: {
            product: true,
          },
        },
      },
    })

    await logPurchasePost(purchase.id)

    return NextResponse.json(updatedPurchase)
  } catch (error) {
    console.error('Error posting purchase:', error)
    return NextResponse.json(
      { error: 'Failed to post purchase' },
      { status: 500 }
    )
  }
}