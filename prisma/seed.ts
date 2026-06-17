import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'

const prisma = new PrismaClient()

async function main() {
  const adminRole = await prisma.role.upsert({
    where: { name: 'ADMIN' },
    update: {},
    create: { name: 'ADMIN', description: 'Administrator' }
  })

  const managerRole = await prisma.role.upsert({
    where: { name: 'MANAGER' },
    update: {},
    create: { name: 'MANAGER', description: 'Manager' }
  })

  const staffRole = await prisma.role.upsert({
    where: { name: 'STAFF' },
    update: {},
    create: { name: 'STAFF', description: 'Staff' }
  })

  const hashed = await bcrypt.hash('ChangeMe123!', 10)

  const admin = await prisma.user.upsert({
    where: { email: 'admin@erp.local' },
    update: { password: hashed, fullName: 'System Administrator' },
    create: {
      email: 'admin@erp.local',
      password: hashed,
      fullName: 'System Administrator',
    },
  })

  const adminRoleEntry = await prisma.userRole.findFirst({ where: { userId: admin.id, roleId: adminRole.id } })
  if (!adminRoleEntry) {
    await prisma.userRole.create({ data: { userId: admin.id, roleId: adminRole.id } })
  }

  const staffUser = await prisma.user.upsert({
    where: { email: 'staff@erp.local' },
    update: { fullName: 'Production Staff', password: await bcrypt.hash('Staff123!', 10) },
    create: {
      email: 'staff@erp.local',
      password: await bcrypt.hash('Staff123!', 10),
      fullName: 'Production Staff',
    },
  })

  const staffRoleEntry = await prisma.userRole.findFirst({ where: { userId: staffUser.id, roleId: staffRole.id } })
  if (!staffRoleEntry) {
    await prisma.userRole.create({ data: { userId: staffUser.id, roleId: staffRole.id } })
  }

  const sampleEmployees = [
    { employeeId: 'EMP-001', fullName: 'Lisa Tan', email: 'lisa@erp.local', position: 'Warehouse Manager', department: 'Inventory', status: 'ACTIVE' },
    { employeeId: 'EMP-002', fullName: 'Rafi Ahmad', email: 'rafi@erp.local', position: 'Production Lead', department: 'Manufacturing', status: 'ACTIVE' },
    { employeeId: 'EMP-003', fullName: 'Siti Nur', email: 'siti@erp.local', position: 'Quality Engineer', department: 'Quality', status: 'ACTIVE' },
  ]

  for (const emp of sampleEmployees) {
    await prisma.employee.upsert({
      where: { employeeId: emp.employeeId },
      update: emp,
      create: {
        ...emp,
        joinDate: new Date(),
      },
    })
  }

  const rawMaterials = [
    { code: 'RM-001', name: 'Steel Coil', category: 'Metals', unit: 'kg', currentStock: 2500, minimumStock: 300, price: '3.50' },
    { code: 'RM-002', name: 'Plastic Resin', category: 'Polymers', unit: 'kg', currentStock: 1850, minimumStock: 250, price: '2.10' },
  ]

  for (const material of rawMaterials) {
    await prisma.rawMaterial.upsert({
      where: { code: material.code },
      update: material,
      create: { ...material },
    })
  }

  const products = [
    { code: 'PR-001', name: 'Industrial Cooler', category: 'HVAC', unit: 'pcs', stock: 45, price: '124.50' },
    { code: 'PR-002', name: 'Control Panel', category: 'Electrical', unit: 'pcs', stock: 30, price: '89.99' },
  ]

  for (const product of products) {
    await prisma.product.upsert({
      where: { code: product.code },
      update: product,
      create: { ...product },
    })
  }

  const productA = await prisma.product.findUnique({ where: { code: 'PR-001' } })
  const productB = await prisma.product.findUnique({ where: { code: 'PR-002' } })

  if (productA) {
    await prisma.productionOrder.upsert({
      where: { orderNumber: 'PO-1001' },
      update: { quantityTarget: 200, status: 'IN_PROGRESS', assignedStaff: 'Rafi Ahmad', dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) },
      create: {
        orderNumber: 'PO-1001',
        productId: productA.id,
        quantityTarget: 200,
        startDate: new Date(),
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        assignedStaff: 'Rafi Ahmad',
        status: 'IN_PROGRESS',
      },
    })
  }

  if (productB) {
    await prisma.productionOrder.upsert({
      where: { orderNumber: 'PO-1002' },
      update: { quantityTarget: 120, status: 'QUEUED', assignedStaff: 'Siti Nur', dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000) },
      create: {
        orderNumber: 'PO-1002',
        productId: productB.id,
        quantityTarget: 120,
        startDate: new Date(),
        dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
        assignedStaff: 'Siti Nur',
        status: 'QUEUED',
      },
    })
  }

  console.log('Seed completed')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
