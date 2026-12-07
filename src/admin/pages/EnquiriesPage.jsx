import { useState } from 'react'
import { Download, Phone, MessageCircle, RefreshCw, Search } from 'lucide-react'
import { STATUS_STYLES } from '../data/mockAdminData.js'

const ALL_STATUSES = ['All', 'New', 'Contacted', 'Visit Scheduled', 'Admitted', 'Closed']
const ALL_PROGRAMS = ['All', 'Playgroup', 'Nursery', 'LKG', 'UKG']

export default function EnquiriesPage({
  enquiries,
  searchQuery,
  onSearchChange,
  onSelectEnquiry,
  onToast,
}) {
  const [statusFilter, setStatusFilter] = useState('All')
  const [programFilter, setProgramFilter] = useState('All')

  const filtered = enquiries.filter((item) => {
    const matchStatus = statusFilter === 'All' || item.status === statusFilter
    const matchProg = programFilter === 'All' || item.shortProgram === programFilter
    const q = searchQuery.trim().toLowerCase()
    const matchQ =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.phone.includes(q) ||
      item.message.toLowerCase().includes(q)
    return matchStatus && matchProg && matchQ
  })

  const exportCsv = () => {
    const header = ['Name', 'Phone', 'Program', 'Status', 'Date', 'Message']
    const lines = filtered.map((r) =>
      [r.name, r.phone, r.program, r.status, r.date, r.message]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(',')
    )
    const blob = new Blob([[header.join(','), ...lines].join('\n')], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'nexgen-enquiries.csv'
    a.click()
    URL.revokeObjectURL(url)
    onToast(`Exported ${filtered.length} enquiries to CSV`)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-fredoka text-[28px] font-semibold text-[#1E293B]">
            Admission Enquiries
          </h1>
          <p className="text-sm text-[#475569]">
            Click any row to open full parent details, follow-up notes, and status controls.
          </p>
        </div>

        <button
          type="button"
          onClick={exportCsv}
          className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-[#1E293B] hover:bg-[#EFF6FF] transition cursor-pointer"
        >
          <Download size={16} />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#536274]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Filter by parent name or phone..."
            className="h-10 w-full rounded-xl border border-slate-300 pl-9 pr-3 text-sm outline-none focus:border-[#2563EB]"
          />
        </div>

        <select
          aria-label="Filter by program"
          value={programFilter}
          onChange={(e) => setProgramFilter(e.target.value)}
          className="h-10 rounded-xl border border-slate-300 bg-white px-3 text-sm font-medium text-[#1E293B]"
        >
          {ALL_PROGRAMS.map((p) => (
            <option key={p} value={p}>
              {p === 'All' ? 'All Programs' : p}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="h-10 rounded-xl border border-slate-300 bg-white px-3 text-sm font-medium text-[#1E293B]"
        >
          {ALL_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s === 'All' ? 'All Statuses' : s}
            </option>
          ))}
        </select>
      </div>

      {/* Enquiries Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-[#F8FAFC] text-xs font-semibold uppercase tracking-wider text-[#536274]">
                <th className="py-3.5 px-4">Parent</th>
                <th className="py-3.5 px-4">Phone</th>
                <th className="py-3.5 px-4">Program</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Quick Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filtered.map((item) => {
                const chip = STATUS_STYLES[item.status] || STATUS_STYLES.New
                const digits = item.phone.replace(/\s/g, '')
                return (
                  <tr
                    key={item.id}
                    onClick={() => onSelectEnquiry(item)}
                    className="hover:bg-[#EFF6FF]/60 transition-colors cursor-pointer"
                  >
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-[#0F172A]">{item.name}</p>
                      <p className="text-xs text-[#536274] line-clamp-1 max-w-xs">{item.message}</p>
                    </td>
                    <td className="py-3.5 px-4 font-medium text-[#334155] whitespace-nowrap">
                      {item.phone}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className="rounded-full bg-[#EFF6FF] px-2.5 py-1 text-xs font-medium text-[#1E40AF]">
                        {item.shortProgram}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#536274] whitespace-nowrap">
                      {item.date}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${chip.bg} ${chip.text}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${chip.dot}`} />
                        {item.status}
                      </span>
                    </td>
                    <td
                      className="py-3.5 px-4 text-right whitespace-nowrap"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="inline-flex items-center gap-1.5">
                        <a
                          href={`tel:+91${digits}`}
                          aria-label={`Call ${item.name}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-[#1D4ED8] hover:bg-[#EFF6FF]"
                        >
                          <Phone size={15} />
                        </a>
                        <a
                          href={`https://wa.me/91${digits}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`WhatsApp ${item.name}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-[#3F6212] hover:bg-[#ECFCCB]/60"
                        >
                          <MessageCircle size={15} />
                        </a>
                        <button
                          type="button"
                          onClick={() => onToast(`Reminder template sent to ${item.name}`)}
                          aria-label={`Resend template to ${item.name}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-[#475569] hover:bg-[#EFF6FF] cursor-pointer"
                        >
                          <RefreshCw size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="py-12 text-center text-sm text-[#536274]">
            No admission enquiries found matching your filters.
          </div>
        )}
      </div>
    </div>
  )
}
