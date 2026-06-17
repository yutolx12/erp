"use client"
export default function KpiCard({ title, value, delta }: { title: string; value: string | number; delta?: string }) {
  return (
    <div className="bg-gradient-to-br from-sky-50 to-white border border-slate-200 p-5 rounded-3xl shadow-xl shadow-slate-200/70">
      <div className="text-sm font-medium uppercase tracking-[0.16em] text-slate-500">{title}</div>
      <div className="mt-3 text-3xl font-semibold text-slate-900">{value}</div>
      {delta && <div className="mt-2 text-sm text-emerald-600">{delta}</div>}
    </div>
  )
}
