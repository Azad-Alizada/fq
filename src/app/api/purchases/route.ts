import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { z } from 'zod'
import { createAuditLog } from '@/lib/audit'

const createPurchaseSchema = z.object({
  supplierId: z.string().min(1),
  warehouseId: z.string().min(1),
  docNumber: z.string().optional(),
  docDate: z.string().optional(),
  notes: z.string().optional(),
  items: z.array(z.object({
    productId: z.string().min(1),
    quantity: z.number().min(0.01),
    unitPrice: z.number().min(0),
  })).min(1),
})

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const status = searchParams.get('status')

    const skip = (page - 1) * limit

    const where = status ? { status: status as any } : {}

    const [purchases, total] = await Promise.all([
      prisma.purchase.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          supplier: true,
          warehouse: true,
          items: {
            include: {
              product: true,
            },
          },
        },
      }),
      prisma.purchase.count({ where }),
    ])

    return NextResponse.json({
      purchases,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('Error fetching purchases:', error)
    return NextResponse.json(
      { error: 'Failed to fetch purchases' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const data = createPurchaseSchema.parse(body)

    const docDate = data.docDate ? new Date(data.docDate) : new Date()

    // Calculate line totals
    const itemsWithTotals = data.items.map(item => ({
      ...item,
      lineTotal: item.quantity * item.unitPrice,
    }))

    const totalAmount = itemsWithTotals.reduce((sum, item) => sum + item.lineTotal, 0)

    const purchase = await prisma.purchase.create({
      data: {
        supplierId: data.supplierId,
        warehouseId: data.warehouseId,
        docNumber: data.docNumber,
        docDate,
        totalAmount,
        notes: data.notes,
        items: {
          create: itemsWithTotals.map(item => ({
            productId: item.productId,
            warehouseId: data.warehouseId,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            lineTotal: item.lineTotal,
          })),
        },
      },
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

    await createAuditLog({
      entity: 'purchases',
      entityId: purchase.id,
      action: 'CREATE',
      payload: data,
    })

    return NextResponse.json(purchase, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation error', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Error creating purchase:', error)
    return NextResponse.json(
      { error: 'Failed to create purchase' },
      { status: 500 }
    )
  }
}