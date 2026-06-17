import prisma from '../../infrastructure/database/prismaClient'
import ExcelJS from 'exceljs'
import PDFDocument from 'pdfkit'

async function pdfBufferFromDoc(doc: PDFKit.PDFDocument): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = []
    // @ts-ignore
    doc.on('data', (chunk) => chunks.push(Buffer.from(chunk)))
    // @ts-ignore
    doc.on('end', () => resolve(Buffer.concat(chunks)))
    doc.on('error', (err: any) => reject(err))
    doc.end()
  })
}

export async function generateInventoryReport(format: 'pdf' | 'excel' = 'excel') {
  const materials = await prisma.rawMaterial.findMany({ where: { deletedAt: null } })
  if (format === 'excel') {
    const wb = new ExcelJS.Workbook()
    const ws = wb.addWorksheet('Inventory')
    ws.addRow(['Material Code', 'Material Name', 'Category', 'Unit', 'Current Stock', 'Minimum Stock', 'Price', 'Status'])
    materials.forEach((m: any) => {
      ws.addRow([m.code, m.name, m.category || '', m.unit, Number(m.currentStock), Number(m.minimumStock), String(m.price || '0.00'), m.status])
    })
    const buf = await wb.xlsx.writeBuffer()
    return { buffer: Buffer.from(buf), contentType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', extension: 'xlsx' }
  }

  // PDF
  const doc = new PDFDocument({ margin: 30 })
  doc.fontSize(16).text('Inventory Report', { align: 'center' })
  doc.moveDown()
  const tableTop = doc.y
  const itemGap = 20
  doc.fontSize(10)
  doc.text('Code', 30, tableTop)
  doc.text('Name', 100, tableTop)
  doc.text('Unit', 300, tableTop)
  doc.text('Stock', 350, tableTop)
  doc.text('Min', 420, tableTop)
  doc.moveDown()
  materials.forEach((m: any, idx: number) => {
    const y = tableTop + 15 + idx * itemGap
    doc.text(m.code, 30, y)
    doc.text(m.name, 100, y, { width: 190 })
    doc.text(m.unit, 300, y)
    doc.text(String(m.currentStock), 350, y)
    doc.text(String(m.minimumStock), 420, y)
  })

  const buffer = await pdfBufferFromDoc(doc)
  return { buffer, contentType: 'application/pdf', extension: 'pdf' }
}

export async function generateProductionReport(format: 'pdf' | 'excel' = 'excel') {
  const orders = await prisma.productionOrder.findMany({ where: { deletedAt: null }, include: { product: true, results: true } })
  if (format === 'excel') {
    const wb = new ExcelJS.Workbook()
    const ws = wb.addWorksheet('Production')
    ws.addRow(['Order Number', 'Product', 'Qty Target', 'Status', 'Start Date', 'Due Date', 'Assigned Staff'])
    orders.forEach((o: any) => ws.addRow([o.orderNumber, o.product?.name || '', Number(o.quantityTarget), o.status, o.startDate?.toISOString() || '', o.dueDate?.toISOString() || '', o.assignedStaff || '']))
    const buf = await wb.xlsx.writeBuffer()
    return { buffer: Buffer.from(buf), contentType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', extension: 'xlsx' }
  }

  const doc = new PDFDocument({ margin: 30 })
  doc.fontSize(16).text('Production Report', { align: 'center' })
  doc.moveDown()
  const tableTop = doc.y
  doc.fontSize(10)
  doc.text('Order', 30, tableTop)
  doc.text('Product', 100, tableTop)
  doc.text('Target', 300, tableTop)
  doc.text('Status', 360, tableTop)
  orders.forEach((o: any, idx: number) => {
    const y = tableTop + 15 + idx * 18
    doc.text(o.orderNumber, 30, y)
    doc.text(o.product?.name || '', 100, y)
    doc.text(String(o.quantityTarget), 300, y)
    doc.text(o.status, 360, y)
  })
  const buffer = await pdfBufferFromDoc(doc)
  return { buffer, contentType: 'application/pdf', extension: 'pdf' }
}
