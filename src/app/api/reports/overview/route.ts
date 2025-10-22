import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const period = searchParams.get('period') || 'today' // today, week, month, year

    const now = new Date()
    let startDate: Date

    switch (period) {
      case 'today':
        startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate())
        break
      case 'week':
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
        break
      case 'month':
        startDate = new Date(now.getFullYear(), now.getMonth(), 1)
        break
      case 'year':
        startDate = new Date(now.getFullYear(), 0, 1)
        break
      default:
        startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    }

    // Get sales data
    const sales = await prisma.sale.findMany({
      where: {
        status: 'POSTED',
        docDate: {
          gte: startDate,
        },
      },
      include: {
        items: true,
      },
    })

    const totalSales = sales.reduce((sum, sale) => sum + Number(sale.totalAmount), 0)
    const totalCOGS = sales.reduce((sum, sale) => 
      sum + sale.items.reduce((itemSum, item) => itemSum + Number(item.cogs), 0), 0
    )

    // Get expenses
    const expenses = await prisma.expense.findMany({
      where: {
        docDate: {
          gte: startDate,
        },
      },
    })

    const totalExpenses = expenses.reduce((sum, expense) => sum + Number(expense.amount), 0)

    // Get top products
    const topProducts = await prisma.saleItem.groupBy({
      by: ['productId'],
      where: {
        sale: {
          status: 'POSTED',
          docDate: {
            gte: startDate,
          },
        },
      },
      _sum: {
        quantity: true,
        lineTotal: true,
      },
      orderBy: {
        _sum: {
          lineTotal: 'desc',
        },
      },
      take: 10,
    })

    const topProductsWithDetails = await Promise.all(
      topProducts.map(async (item) => {
        const product = await prisma.product.findUnique({
          where: { id: item.productId },
        })
        return {
          product,
          quantity: item._sum.quantity || 0,
          totalSales: item._sum.lineTotal || 0,
        }
      })
    )

    // Get stock levels
    const stockLevels = await prisma.stockLot.findMany({
      include: {
        product: true,
        warehouse: true,
      },
      where: {
        quantity: {
          gt: 0,
        },
      },
    })

    const netProfit = totalSales - totalCOGS - totalExpenses

    return NextResponse.json({
      period,
      metrics: {
        totalSales,
        totalCOGS,
        totalExpenses,
        netProfit,
        salesCount: sales.length,
      },
      topProducts: topProductsWithDetails,
      stockLevels,
    })
  } catch (error) {
    console.error('Error fetching overview report:', error)
    return NextResponse.json(
      { error: 'Failed to fetch overview report' },
      { status: 500 }
    )
  }
}