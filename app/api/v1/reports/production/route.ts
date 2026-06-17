import { NextResponse } from 'next/server'
import { generateProductionReport } from '../../../../../../src/modules/reports/service'
import { requireAuth } from '../../../../../../src/infrastructure/middleware/auth'
import { hasRole } from '../../../../../../src/infrastructure/middleware/rbac'

export async function GET(req: Request) {
  const user = await requireAuth(new Request(req.url, { headers: req.headers }))
  if (!user) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
  if (!hasRole(user, ['ADMIN', 'MANAGER'])) return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 })
  const url = new URL(req.url)
  const format = (url.searchParams.get('format') || 'excel') as 'pdf' | 'excel'
  const report = await generateProductionReport(format)
  const filename = `production_report.${report.extension}`
  return new Response(report.buffer, {
    status: 200,
    headers: {
      'Content-Type': report.contentType,
      'Content-Disposition': `attachment; filename="${filename}"`
    }
  })
}
