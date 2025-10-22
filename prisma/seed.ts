import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Starting seed...')

  // Create roles
  const adminRole = await prisma.appRole.upsert({
    where: { name: 'admin' },
    update: {},
    create: {
      name: 'admin',
      description: 'Full system access',
    },
  })

  const managerRole = await prisma.appRole.upsert({
    where: { name: 'manager' },
    update: {},
    create: {
      name: 'manager',
      description: 'Management access to operations and reports',
    },
  })

  const cashierRole = await prisma.appRole.upsert({
    where: { name: 'cashier' },
    update: {},
    create: {
      name: 'cashier',
      description: 'Sales and payment access',
    },
  })

  const storekeeperRole = await prisma.appRole.upsert({
    where: { name: 'storekeeper' },
    update: {},
    create: {
      name: 'storekeeper',
      description: 'Purchase and production access',
    },
  })

  const viewerRole = await prisma.appRole.upsert({
    where: { name: 'viewer' },
    update: {},
    create: {
      name: 'viewer',
      description: 'Read-only access',
    },
  })

  // Create admin user
  const adminUser = await prisma.appUser.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      authId: 'admin-auth-id',
      email: 'admin@example.com',
      firstName: 'Admin',
      lastName: 'User',
      isActive: true,
    },
  })

  // Assign admin role to admin user
  await prisma.appUserRole.upsert({
    where: {
      userId_roleId: {
        userId: adminUser.id,
        roleId: adminRole.id,
      },
    },
    update: {},
    create: {
      userId: adminUser.id,
      roleId: adminRole.id,
    },
  })

  // Create warehouses
  const warehouse1 = await prisma.warehouse.create({
    data: {
      name: 'Main Warehouse',
      location: 'Building A, Floor 1',
      isActive: true,
    },
  })

  const warehouse2 = await prisma.warehouse.create({
    data: {
      name: 'Secondary Warehouse',
      location: 'Building B, Floor 2',
      isActive: true,
    },
  })

  // Create products
  const products = [
    {
      sku: 'QUMAT-001',
      name: 'QUMAT Kombi Mix',
      unit: 'kg',
      cost: 15.50,
      price: 25.00,
      isActive: true,
    },
    {
      sku: 'CEMENT-001',
      name: 'Portland Cement 50kg',
      unit: 'bag',
      cost: 8.00,
      price: 12.00,
      isActive: true,
    },
    {
      sku: 'SAND-001',
      name: 'Fine Sand',
      unit: 'm3',
      cost: 20.00,
      price: 35.00,
      isActive: true,
    },
    {
      sku: 'GRAVEL-001',
      name: 'Coarse Gravel',
      unit: 'm3',
      cost: 18.00,
      price: 30.00,
      isActive: true,
    },
    {
      sku: 'STEEL-001',
      name: 'Reinforcement Steel 12mm',
      unit: 'm',
      cost: 2.50,
      price: 4.00,
      isActive: true,
    },
    {
      sku: 'BRICK-001',
      name: 'Red Brick',
      unit: 'pcs',
      cost: 0.15,
      price: 0.25,
      isActive: true,
    },
    {
      sku: 'TILE-001',
      name: 'Ceramic Tile 30x30',
      unit: 'm2',
      cost: 12.00,
      price: 20.00,
      isActive: true,
    },
    {
      sku: 'PAINT-001',
      name: 'Interior Paint White',
      unit: 'liter',
      cost: 8.50,
      price: 15.00,
      isActive: true,
    },
    {
      sku: 'PIPE-001',
      name: 'PVC Pipe 50mm',
      unit: 'm',
      cost: 3.00,
      price: 5.00,
      isActive: true,
    },
    {
      sku: 'WIRE-001',
      name: 'Electrical Wire 2.5mm',
      unit: 'm',
      cost: 1.20,
      price: 2.00,
      isActive: true,
    },
  ]

  const createdProducts = []
  for (const productData of products) {
    const product = await prisma.product.create({
      data: productData,
    })
    createdProducts.push(product)
  }

  // Create stock lots for products
  for (const product of createdProducts) {
    await prisma.stockLot.create({
      data: {
        productId: product.id,
        warehouseId: warehouse1.id,
        quantity: Math.floor(Math.random() * 100) + 10, // Random stock between 10-110
        avgCost: product.cost,
      },
    })
  }

  // Create customers
  const customers = [
    {
      name: 'ABC Construction Ltd',
      contactName: 'John Smith',
      email: 'john@abcconstruction.com',
      phone: '+1-555-0101',
      taxNumber: 'TAX123456789',
      address: '123 Construction St, City, State 12345',
      isActive: true,
    },
    {
      name: 'XYZ Builders Inc',
      contactName: 'Sarah Johnson',
      email: 'sarah@xyzbuilders.com',
      phone: '+1-555-0102',
      taxNumber: 'TAX987654321',
      address: '456 Builder Ave, City, State 12345',
      isActive: true,
    },
    {
      name: 'Metro Construction Co',
      contactName: 'Mike Wilson',
      email: 'mike@metroconstruction.com',
      phone: '+1-555-0103',
      taxNumber: 'TAX456789123',
      address: '789 Metro Blvd, City, State 12345',
      isActive: true,
    },
    {
      name: 'Elite Builders LLC',
      contactName: 'Lisa Brown',
      email: 'lisa@elitebuilders.com',
      phone: '+1-555-0104',
      taxNumber: 'TAX789123456',
      address: '321 Elite Way, City, State 12345',
      isActive: true,
    },
    {
      name: 'Premier Construction',
      contactName: 'David Davis',
      email: 'david@premierconstruction.com',
      phone: '+1-555-0105',
      taxNumber: 'TAX321654987',
      address: '654 Premier Dr, City, State 12345',
      isActive: true,
    },
  ]

  const createdCustomers = []
  for (const customerData of customers) {
    const customer = await prisma.customer.create({
      data: customerData,
    })
    createdCustomers.push(customer)
  }

  // Create suppliers
  const suppliers = [
    {
      name: 'Global Materials Corp',
      contactName: 'Robert Taylor',
      email: 'robert@globalmaterials.com',
      phone: '+1-555-0201',
      taxNumber: 'SUP123456789',
      address: '100 Materials St, City, State 12345',
      isActive: true,
    },
    {
      name: 'Premium Supplies Ltd',
      contactName: 'Jennifer White',
      email: 'jennifer@premiumsupplies.com',
      phone: '+1-555-0202',
      taxNumber: 'SUP987654321',
      address: '200 Supplies Ave, City, State 12345',
      isActive: true,
    },
    {
      name: 'Quality Builders Supply',
      contactName: 'Michael Green',
      email: 'michael@qualitybuilders.com',
      phone: '+1-555-0203',
      taxNumber: 'SUP456789123',
      address: '300 Quality Blvd, City, State 12345',
      isActive: true,
    },
  ]

  const createdSuppliers = []
  for (const supplierData of suppliers) {
    const supplier = await prisma.supplier.create({
      data: supplierData,
    })
    createdSuppliers.push(supplier)
  }

  // Create sample purchases
  const purchase1 = await prisma.purchase.create({
    data: {
      supplierId: createdSuppliers[0].id,
      warehouseId: warehouse1.id,
      docNumber: 'PUR-001',
      docDate: new Date('2024-01-15'),
      status: 'POSTED',
      totalAmount: 0, // Will be calculated
      notes: 'Initial stock purchase',
    },
  })

  // Add purchase items
  const purchaseItems1 = [
    { productId: createdProducts[0].id, quantity: 50, unitPrice: 15.50 },
    { productId: createdProducts[1].id, quantity: 100, unitPrice: 8.00 },
    { productId: createdProducts[2].id, quantity: 20, unitPrice: 20.00 },
  ]

  let purchase1Total = 0
  for (const item of purchaseItems1) {
    const lineTotal = item.quantity * item.unitPrice
    purchase1Total += lineTotal
    
    await prisma.purchaseItem.create({
      data: {
        purchaseId: purchase1.id,
        productId: item.productId,
        warehouseId: warehouse1.id,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        lineTotal,
      },
    })
  }

  // Update purchase total
  await prisma.purchase.update({
    where: { id: purchase1.id },
    data: { totalAmount: purchase1Total },
  })

  // Create sample sales
  const sale1 = await prisma.sale.create({
    data: {
      customerId: createdCustomers[0].id,
      warehouseId: warehouse1.id,
      docNumber: 'SAL-001',
      docDate: new Date('2024-01-20'),
      status: 'POSTED',
      totalAmount: 0, // Will be calculated
      notes: 'First sale to ABC Construction',
    },
  })

  // Add sale items
  const saleItems1 = [
    { productId: createdProducts[0].id, quantity: 10, unitPrice: 25.00 },
    { productId: createdProducts[1].id, quantity: 20, unitPrice: 12.00 },
    { productId: createdProducts[2].id, quantity: 5, unitPrice: 35.00 },
  ]

  let sale1Total = 0
  for (const item of saleItems1) {
    const lineTotal = item.quantity * item.unitPrice
    sale1Total += lineTotal
    
    await prisma.saleItem.create({
      data: {
        saleId: sale1.id,
        productId: item.productId,
        warehouseId: warehouse1.id,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        lineTotal,
        cogs: item.quantity * 15.50, // Using average cost
      },
    })
  }

  // Update sale total
  await prisma.sale.update({
    where: { id: sale1.id },
    data: { totalAmount: sale1Total },
  })

  // Create sample expenses
  await prisma.expense.create({
    data: {
      category: 'Office Supplies',
      docDate: new Date('2024-01-10'),
      amount: 150.00,
      notes: 'Office stationery and supplies',
    },
  })

  await prisma.expense.create({
    data: {
      category: 'Utilities',
      docDate: new Date('2024-01-12'),
      amount: 300.00,
      notes: 'Electricity and water bills',
    },
  })

  await prisma.expense.create({
    data: {
      category: 'Transportation',
      docDate: new Date('2024-01-14'),
      amount: 200.00,
      notes: 'Delivery and transportation costs',
    },
  })

  // Create sample payments
  await prisma.payment.create({
    data: {
      direction: 'IN',
      partyType: 'CUSTOMER',
      partyId: createdCustomers[0].id,
      amount: sale1Total,
      method: 'TRANSFER',
      reference: 'PAY-001',
      notes: 'Payment for sale SAL-001',
    },
  })

  await prisma.payment.create({
    data: {
      direction: 'OUT',
      partyType: 'SUPPLIER',
      partyId: createdSuppliers[0].id,
      amount: purchase1Total,
      method: 'TRANSFER',
      reference: 'PAY-002',
      notes: 'Payment for purchase PUR-001',
    },
  })

  console.log('Seed completed successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })