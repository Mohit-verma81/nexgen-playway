import { useEffect, useState } from 'react'
import {
  Plus,
  Trash2,
  Save,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  Image as ImageIcon,
  Video,
  MessageSquare,
  CheckCircle2,
  ShieldCheck,
  Table as TableIcon,
  LayoutGrid,
  Pencil,
  X,
  ArrowLeft,
} from 'lucide-react'
import MediaField from '../components/MediaField.jsx'
import AddMediaModal from '../components/AddMediaModal.jsx'
import { TEAM_ACTIVITY } from '../data/mockAdminData.js'

function ViewToggle({ mode, onChange }) {
  return (
    <div
      role="group"
      aria-label="View mode"
      className="inline-flex rounded-xl border border-slate-200 bg-white p-1"
    >
      <button
        type="button"
        onClick={() => onChange('table')}
        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
          mode === 'table'
            ? 'bg-[#2563EB] text-white'
            : 'text-[#536274] hover:bg-slate-100'
        }`}
      >
        <TableIcon size={13} />
        <span>Table</span>
      </button>
      <button
        type="button"
        onClick={() => onChange('cards')}
        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
          mode === 'cards'
            ? 'bg-[#2563EB] text-white'
            : 'text-[#536274] hover:bg-slate-100'
        }`}
      >
        <LayoutGrid size={13} />
        <span>Cards</span>
      </button>
    </div>
  )
}

function EditModal({ open, title, onClose, children }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-[1px]" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="relative z-10 w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl space-y-4"
      >
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="font-fredoka text-xl font-semibold text-[#1E293B]">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>
        {children}
        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={onClose}
            className="h-10 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] px-5 text-xs font-semibold text-white cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  )
}

function MediaThumb({ src, type }) {
  const isVid = type === 'video' || /\.(mp4|webm|mov)(\?.*)?$/i.test(src || '')
  return (
    <div className="h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-slate-100 flex items-center justify-center">
      {src ? (
        isVid ? (
          <video src={src} muted playsInline className="h-full w-full object-cover" />
        ) : (
          <img src={src} alt="" className="h-full w-full object-cover" />
        )
      ) : (
        <ImageIcon size={16} className="text-slate-400" />
      )}
    </div>
  )
}

function SectionToolbar({
  title,
  subtitle,
  saving,
  hasChanges = false,
  onSave,
  onReset,
}) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-fredoka text-[28px] font-semibold leading-tight text-[#1E293B]">
            {title}
          </h1>
          <p className="mt-1 text-sm text-[#536274]">{subtitle}</p>
        </div>
        <div className="flex items-center gap-2.5">
          {onReset && (
            <button
              type="button"
              onClick={onReset}
              disabled={saving}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 text-xs font-semibold text-[#334155] hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw size={14} />
              <span>Reset Default</span>
            </button>
          )}
          {onSave && (
            <button
              type="button"
              onClick={onSave}
              disabled={saving}
              className={`inline-flex h-10 items-center gap-1.5 rounded-xl px-4 text-xs font-semibold text-white shadow-sm cursor-pointer disabled:opacity-60 transition ${
                hasChanges
                  ? 'bg-[#D97706] hover:bg-[#B45309] ring-2 ring-amber-300'
                  : 'bg-[#2563EB] hover:bg-[#1D4ED8]'
              }`}
            >
              <Save size={14} />
              <span>{saving ? 'Saving...' : 'Save Changes'}</span>
            </button>
          )}
        </div>
      </div>

      {hasChanges && (
        <div className="flex items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-medium text-amber-900">
          <span>
            You have unsaved changes. Click <strong>Save Changes</strong> to publish them on the website.
          </span>
        </div>
      )}
    </div>
  )
}

function HeroEditor({ data, saving, onSave, onReset, onToast }) {
  const [hero, setHero] = useState(data)
  useEffect(() => setHero(data), [data])

  const updateHighlight = (idx, label) => {
    setHero((prev) => ({
      ...prev,
      highlights: prev.highlights.map((h, i) => (i === idx ? { ...h, label } : h)),
    }))
  }

  const addHighlight = () => {
    setHero((prev) => ({
      ...prev,
      highlights: [
        ...prev.highlights,
        { id: `hl-${Date.now()}`, label: 'New Highlight', icon: 'Star' },
      ],
    }))
  }

  const removeHighlight = (idx) => {
    setHero((prev) => ({
      ...prev,
      highlights: prev.highlights.filter((_, i) => i !== idx),
    }))
  }

  const hasChanges = JSON.stringify(hero) !== JSON.stringify(data)

  return (
    <div className="flex flex-col gap-6">
      <SectionToolbar
        title="Hero & Highlights"
        subtitle="Update the main hero image, tagline, CTA labels, and floating highlights."
        saving={saving}
        hasChanges={hasChanges}
        onSave={() => onSave('hero', hero)}
        onReset={() => onReset('hero')}
      />

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <h2 className="font-fredoka text-lg font-semibold text-[#1E293B]">
            Hero Banner Content
          </h2>

          <MediaField
            label="Hero Banner Photo"
            value={hero.heroImage}
            mediaType="image"
            accept="image/*"
            hint="Recommended: 1600 × 1020 px (Landscape JPG/PNG/WebP, max 5 MB)"
            onChange={(url) => setHero((prev) => ({ ...prev, heroImage: url }))}
            onToast={onToast}
          />

          <div>
            <label className="block text-xs font-semibold text-[#334155] mb-1">
              Image Alt Text
            </label>
            <input
              type="text"
              value={hero.heroImageAlt || ''}
              onChange={(e) => setHero((prev) => ({ ...prev, heroImageAlt: e.target.value }))}
              className="h-10 w-full rounded-xl border border-slate-300 px-3 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#334155] mb-1">
              Eyebrow Badge
            </label>
            <input
              type="text"
              value={hero.eyebrow || ''}
              onChange={(e) => setHero((prev) => ({ ...prev, eyebrow: e.target.value }))}
              className="h-10 w-full rounded-xl border border-slate-300 px-3 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#334155] mb-1">
              Hero Subtitle
            </label>
            <textarea
              rows={3}
              value={hero.subtitle || ''}
              onChange={(e) => setHero((prev) => ({ ...prev, subtitle: e.target.value }))}
              className="w-full rounded-xl border border-slate-300 p-3 text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#334155] mb-1">
                Primary Button
              </label>
              <input
                type="text"
                value={hero.primaryCtaLabel || ''}
                onChange={(e) =>
                  setHero((prev) => ({ ...prev, primaryCtaLabel: e.target.value }))
                }
                className="h-10 w-full rounded-xl border border-slate-300 px-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#334155] mb-1">
                Secondary Button
              </label>
              <input
                type="text"
                value={hero.secondaryCtaLabel || ''}
                onChange={(e) =>
                  setHero((prev) => ({ ...prev, secondaryCtaLabel: e.target.value }))
                }
                className="h-10 w-full rounded-xl border border-slate-300 px-3 text-sm"
              />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-fredoka text-lg font-semibold text-[#1E293B]">
              Floating Highlights ({hero.highlights?.length || 0})
            </h2>
            <button
              type="button"
              onClick={addHighlight}
              className="inline-flex items-center gap-1 rounded-lg bg-[#EFF6FF] px-3 py-1.5 text-xs font-semibold text-[#1E40AF] hover:bg-[#DBEAFE] cursor-pointer"
            >
              <Plus size={14} />
              <span>Add Highlight</span>
            </button>
          </div>

          <div className="space-y-2.5">
            {(hero.highlights || []).map((hl, idx) => (
              <div key={hl.id || idx} className="flex items-center gap-2">
                <input
                  type="text"
                  value={hl.label}
                  onChange={(e) => updateHighlight(idx, e.target.value)}
                  className="h-10 flex-1 rounded-xl border border-slate-300 px-3 text-sm"
                />
                <button
                  type="button"
                  onClick={() => removeHighlight(idx)}
                  aria-label="Delete highlight"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-red-600 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function ProgramsEditor({ data, saving, onSave, onReset, onToast }) {
  const [programs, setPrograms] = useState(data)
  const [viewMode, setViewMode] = useState('table')
  const [editIdx, setEditIdx] = useState(null)
  useEffect(() => setPrograms(data), [data])

  const updateItem = (idx, patch) => {
    setPrograms((list) => list.map((item, i) => (i === idx ? { ...item, ...patch } : item)))
  }

  const addProgram = () => {
    const nextIdx = programs.length
    setPrograms((list) => [
      ...list,
      {
        id: `program-${Date.now()}`,
        title: 'New Program',
        age: '2 – 4 years',
        image: '/assets/images/programs/playgroup-girl.jpg',
        description: 'Activity-based early learning program.',
        accentColor: '#2563EB',
        enquireText: 'Enquire Now',
      },
    ])
    setEditIdx(nextIdx)
    onToast?.('Program added — click "Save Changes" to publish on website.')
  }

  const deleteProgram = (idx) => {
    setPrograms((list) => list.filter((_, i) => i !== idx))
    if (editIdx === idx) setEditIdx(null)
    onToast?.('Program removed — click "Save Changes" to publish on website.')
  }

  const editingProgram = editIdx !== null ? programs[editIdx] : null
  const hasChanges = JSON.stringify(programs) !== JSON.stringify(data)

  return (
    <div className="flex flex-col gap-6">
      <SectionToolbar
        title="Programs"
        subtitle="Add, edit, or remove Playgroup, Nursery, LKG & UKG cards and photos."
        saving={saving}
        hasChanges={hasChanges}
        onSave={() => onSave('programs', programs)}
        onReset={() => onReset('programs')}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <ViewToggle mode={viewMode} onChange={setViewMode} />
        <button
          type="button"
          onClick={addProgram}
          className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#EFF6FF] px-4 text-xs font-semibold text-[#1E40AF] hover:bg-[#DBEAFE] cursor-pointer"
        >
          <Plus size={15} />
          <span>Add Program</span>
        </button>
      </div>

      {viewMode === 'table' ? (
        <div className="rounded-2xl border border-slate-200 bg-white overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-[#F8FAFC] text-xs font-semibold uppercase tracking-wider text-[#536274]">
                <th className="px-4 py-3">Photo</th>
                <th className="px-4 py-3">Program</th>
                <th className="px-4 py-3">Age Group</th>
                <th className="px-4 py-3">Description</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {programs.map((prog, idx) => (
                <tr key={prog.id || idx} className="hover:bg-[#F8FAFC]">
                  <td className="px-4 py-3">
                    <MediaThumb src={prog.image} type="image" />
                  </td>
                  <td className="px-4 py-3 font-semibold text-[#0F172A]">
                    <span className="inline-flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: prog.accentColor || '#2563EB' }}
                      />
                      <span>{prog.title}</span>
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#334155]">{prog.age}</td>
                  <td className="px-4 py-3 text-xs text-[#536274] max-w-xs truncate">
                    {prog.description}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setEditIdx(idx)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#1E40AF] hover:bg-[#EFF6FF] cursor-pointer"
                      >
                        <Pencil size={13} />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteProgram(idx)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 size={13} />
                        <span>Delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {programs.map((prog, idx) => (
            <div
              key={prog.id || idx}
              className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#536274]">
                  Program #{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() => deleteProgram(idx)}
                  className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 size={14} />
                  <span>Delete</span>
                </button>
              </div>

              <MediaField
                label="Program Photo"
                value={prog.image}
                mediaType="image"
                accept="image/*"
                onChange={(url) => updateItem(idx, { image: url })}
                onToast={onToast}
              />

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#334155] mb-1">Title</label>
                  <input
                    type="text"
                    value={prog.title}
                    onChange={(e) => updateItem(idx, { title: e.target.value })}
                    className="h-10 w-full rounded-xl border border-slate-300 px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#334155] mb-1">Age Group</label>
                  <input
                    type="text"
                    value={prog.age}
                    onChange={(e) => updateItem(idx, { age: e.target.value })}
                    className="h-10 w-full rounded-xl border border-slate-300 px-3 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#334155] mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={prog.description}
                  onChange={(e) => updateItem(idx, { description: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 p-2.5 text-sm"
                />
              </div>

              <div className="flex items-center gap-3">
                <label className="text-xs font-semibold text-[#334155]">Badge Color</label>
                <input
                  type="color"
                  value={prog.accentColor || '#2563EB'}
                  onChange={(e) => updateItem(idx, { accentColor: e.target.value })}
                  className="h-8 w-12 rounded border border-slate-300 cursor-pointer"
                />
                <span className="text-xs text-[#536274]">{prog.accentColor}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <EditModal
        open={Boolean(editingProgram)}
        title={`Edit ${editingProgram?.title || 'Program'}`}
        onClose={() => setEditIdx(null)}
      >
        {editingProgram && (
          <div className="space-y-3.5">
            <MediaField
              label="Program Photo"
              value={editingProgram.image}
              mediaType="image"
              accept="image/*"
              hint="Recommended: 800 × 600 px (4:3 Landscape, max 5 MB)"
              onChange={(url) => updateItem(editIdx, { image: url })}
              onToast={onToast}
            />
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#334155] mb-1">Title</label>
                <input
                  type="text"
                  value={editingProgram.title}
                  onChange={(e) => updateItem(editIdx, { title: e.target.value })}
                  className="h-10 w-full rounded-xl border border-slate-300 px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#334155] mb-1">Age Group</label>
                <input
                  type="text"
                  value={editingProgram.age}
                  onChange={(e) => updateItem(editIdx, { age: e.target.value })}
                  className="h-10 w-full rounded-xl border border-slate-300 px-3 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#334155] mb-1">Description</label>
              <textarea
                rows={3}
                value={editingProgram.description}
                onChange={(e) => updateItem(editIdx, { description: e.target.value })}
                className="w-full rounded-xl border border-slate-300 p-2.5 text-sm"
              />
            </div>
            <div className="flex items-center gap-3">
              <label className="text-xs font-semibold text-[#334155]">Badge Color</label>
              <input
                type="color"
                value={editingProgram.accentColor || '#2563EB'}
                onChange={(e) => updateItem(editIdx, { accentColor: e.target.value })}
                className="h-8 w-12 rounded border border-slate-300 cursor-pointer"
              />
            </div>
          </div>
        )}
      </EditModal>
    </div>
  )
}

function GalleryEditor({
  data,
  categoriesProp,
  saving,
  onSave,
  onReset,
  onToast,
}) {
  const [items, setItems] = useState(data)
  const [customCategories, setCustomCategories] = useState(
    categoriesProp && categoriesProp.length > 0
      ? categoriesProp
      : ['Campus', 'Classroom', 'Activity', 'Celebration']
  )
  const [catFilter, setCatFilter] = useState('All')
  const [addingCat, setAddingCat] = useState(false)
  const [newCatName, setNewCatName] = useState('')
  const [viewMode, setViewMode] = useState('table')
  const [addOpen, setAddOpen] = useState(false)
  const [editIdx, setEditIdx] = useState(null)
  useEffect(() => setItems(data), [data])
  useEffect(() => {
    if (categoriesProp && categoriesProp.length > 0) {
      setCustomCategories(categoriesProp)
    }
  }, [categoriesProp])

  const categories = ['All', ...customCategories]
  const filtered = items
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => catFilter === 'All' || item.category === catFilter)

  const handleAddCategory = (e) => {
    e.preventDefault()
    const clean = newCatName.trim()
    if (!clean) return
    if (customCategories.some((c) => c.toLowerCase() === clean.toLowerCase())) {
      onToast?.(`Category "${clean}" already exists.`)
      return
    }
    const nextCats = [...customCategories, clean]
    setCustomCategories(nextCats)
    setCatFilter(clean)
    setNewCatName('')
    setAddingCat(false)
    onSave('galleryCategories', nextCats)
  }

  const handleAddMediaItems = (newItems) => {
    const mapped = newItems.map((m, idx) => ({
      id: `gal-${Date.now()}-${idx}`,
      type: m.type || 'image',
      src: m.src,
      title: m.title || 'Campus Moment',
      alt: m.title || 'NexGen Playway campus activity',
      category: m.category || (catFilter === 'All' ? 'Campus' : catFilter),
    }))
    setItems((list) => [...mapped, ...list])
  }

  const updateItem = (idx, patch) => {
    setItems((list) => list.map((it, i) => (i === idx ? { ...it, ...patch } : it)))
  }

  const deleteItem = (idx) => {
    setItems((list) => list.filter((_, i) => i !== idx))
    if (editIdx === idx) setEditIdx(null)
  }

  const editingItem = editIdx !== null ? items[editIdx] : null
  const hasChanges = JSON.stringify(items) !== JSON.stringify(data)

  return (
    <div className="flex flex-col gap-6">
      <SectionToolbar
        title="Campus Gallery"
        subtitle={`Manage all ${items.length} photos and videos in the Campus Tour gallery.`}
        saving={saving}
        hasChanges={hasChanges}
        onSave={() => onSave('gallery', items)}
        onReset={() => onReset('gallery')}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCatFilter(cat)}
              className={`h-9 rounded-full border px-3.5 text-xs font-medium cursor-pointer transition ${
                catFilter === cat
                  ? 'bg-[#2563EB] border-[#2563EB] text-white'
                  : 'bg-white border-slate-200 text-[#536274] hover:border-blue-300'
              }`}
            >
              {cat}
            </button>
          ))}

          {!addingCat ? (
            <button
              type="button"
              onClick={() => setAddingCat(true)}
              className="inline-flex h-9 items-center gap-1 rounded-full border border-dashed border-blue-300 bg-[#EFF6FF]/60 px-3 text-xs font-semibold text-[#1E40AF] hover:bg-[#EFF6FF] cursor-pointer"
            >
              <Plus size={13} />
              <span>Add Category</span>
            </button>
          ) : (
            <form onSubmit={handleAddCategory} className="inline-flex items-center gap-1.5">
              <input
                type="text"
                autoFocus
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                placeholder="Category name..."
                className="h-9 w-36 rounded-full border border-blue-300 bg-white px-3 text-xs outline-none"
              />
              <button
                type="submit"
                className="h-9 rounded-full bg-[#2563EB] px-3 text-xs font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
              >
                Add
              </button>
              <button
                type="button"
                onClick={() => {
                  setAddingCat(false)
                  setNewCatName('')
                }}
                aria-label="Cancel add category"
                className="flex h-8 w-8 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X size={14} />
              </button>
            </form>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          <ViewToggle mode={viewMode} onChange={setViewMode} />
          <button
            type="button"
            onClick={() => setAddOpen(true)}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#EFF6FF] px-4 text-xs font-semibold text-[#1E40AF] hover:bg-[#DBEAFE] cursor-pointer"
          >
            <Plus size={15} />
            <span>Add Photo / Video</span>
          </button>
        </div>
      </div>

      <AddMediaModal
        open={addOpen}
        heading="Add Campus Photo or Video"
        hint="Recommended: 1200 × 800 px (Landscape) or MP4 reel (max 25 MB)"
        showCategory
        categories={customCategories}
        defaultCategory={catFilter === 'All' ? customCategories[0] || 'Campus' : catFilter}
        onClose={() => setAddOpen(false)}
        onAddItems={handleAddMediaItems}
        onToast={onToast}
      />

      {viewMode === 'table' ? (
        <div className="rounded-2xl border border-slate-200 bg-white overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-[#F8FAFC] text-xs font-semibold uppercase tracking-wider text-[#536274]">
                <th className="px-4 py-3">Preview</th>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(({ item, index }) => (
                <tr key={item.id || index} className="hover:bg-[#F8FAFC]">
                  <td className="px-4 py-2.5">
                    <MediaThumb src={item.src} type={item.type} />
                  </td>
                  <td className="px-4 py-2.5 font-semibold text-[#0F172A]">
                    <div>{item.title || 'Untitled'}</div>
                    <div className="text-xs font-normal text-[#536274] truncate max-w-xs">
                      {item.alt}
                    </div>
                  </td>
                  <td className="px-4 py-2.5 text-xs text-[#334155]">{item.category}</td>
                  <td className="px-4 py-2.5 text-xs text-[#536274] capitalize">
                    {item.type || 'image'}
                  </td>
                  <td className="px-4 py-2.5 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setEditIdx(index)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#1E40AF] hover:bg-[#EFF6FF] cursor-pointer"
                      >
                        <Pencil size={13} />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteItem(index)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 size={13} />
                        <span>Delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map(({ item, index }) => (
            <div
              key={item.id || index}
              className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E40AF]">
                  {item.type === 'video' ? <Video size={14} /> : <ImageIcon size={14} />}
                  <span>{item.category}</span>
                </span>
                <button
                  type="button"
                  onClick={() => deleteItem(index)}
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 size={13} />
                  <span>Delete</span>
                </button>
              </div>

              <MediaField
                label="Photo or Video"
                value={item.src}
                mediaType={item.type || 'auto'}
                onChange={(url, detectedType) =>
                  updateItem(index, { src: url, type: detectedType })
                }
                onToast={onToast}
              />

              <div className="grid grid-cols-2 gap-2.5">
                <input
                  type="text"
                  value={item.title || ''}
                  onChange={(e) => updateItem(index, { title: e.target.value })}
                  placeholder="Title"
                  className="h-9 rounded-xl border border-slate-300 px-3 text-xs"
                />
                <select
                  value={item.category || 'Campus'}
                  onChange={(e) => updateItem(index, { category: e.target.value })}
                  className="h-9 rounded-xl border border-slate-300 px-2.5 text-xs bg-white"
                >
                  {categories
                    .filter((c) => c !== 'All')
                    .map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                </select>
              </div>

              <input
                type="text"
                value={item.alt || ''}
                onChange={(e) => updateItem(index, { alt: e.target.value })}
                placeholder="Alt description"
                className="h-9 w-full rounded-xl border border-slate-300 px-3 text-xs"
              />
            </div>
          ))}
        </div>
      )}

      <EditModal
        open={Boolean(editingItem)}
        title={`Edit ${editingItem?.title || 'Gallery Item'}`}
        onClose={() => setEditIdx(null)}
      >
        {editingItem && (
          <div className="space-y-3.5">
            <MediaField
              label="Photo or Video"
              value={editingItem.src}
              mediaType={editingItem.type || 'auto'}
              onChange={(url, detectedType) =>
                updateItem(editIdx, { src: url, type: detectedType })
              }
              onToast={onToast}
            />
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-xs font-semibold text-[#334155] mb-1">Title</label>
                <input
                  type="text"
                  value={editingItem.title || ''}
                  onChange={(e) => updateItem(editIdx, { title: e.target.value })}
                  className="h-10 w-full rounded-xl border border-slate-300 px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#334155] mb-1">Category</label>
                <select
                  value={editingItem.category || 'Campus'}
                  onChange={(e) => updateItem(editIdx, { category: e.target.value })}
                  className="h-10 w-full rounded-xl border border-slate-300 px-2.5 text-sm bg-white"
                >
                  {categories
                    .filter((c) => c !== 'All')
                    .map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#334155] mb-1">
                Description / Alt Text
              </label>
              <input
                type="text"
                value={editingItem.alt || ''}
                onChange={(e) => updateItem(editIdx, { alt: e.target.value })}
                className="h-10 w-full rounded-xl border border-slate-300 px-3 text-sm"
              />
            </div>
          </div>
        )}
      </EditModal>
    </div>
  )
}

function VideoBubblesEditor({ data, saving, onSave, onReset, onToast }) {
  const [bubbles, setBubbles] = useState(data)
  const [viewMode, setViewMode] = useState('table')
  const [addOpen, setAddOpen] = useState(false)
  const [editIdx, setEditIdx] = useState(null)
  useEffect(() => setBubbles(data), [data])

  const updateBubble = (idx, patch) => {
    setBubbles((list) => list.map((b, i) => (i === idx ? { ...b, ...patch } : b)))
  }

  const handleAddBubbles = (newItems) => {
    const mapped = newItems.map((m, idx) => ({
      id: `bub-${Date.now()}-${idx}`,
      title: m.title || 'New Video Moment',
      src: m.src,
      color: '#4361EE',
      size: 'medium',
      layout: '',
    }))
    setBubbles((list) => [...list, ...mapped])
  }

  const deleteBubble = (idx) => {
    setBubbles((list) => list.filter((_, i) => i !== idx))
    if (editIdx === idx) setEditIdx(null)
  }

  const editingBubble = editIdx !== null ? bubbles[editIdx] : null
  const hasChanges = JSON.stringify(bubbles) !== JSON.stringify(data)

  return (
    <div className="flex flex-col gap-6">
      <SectionToolbar
        title="Magical Video Bubbles"
        subtitle="Replace, add, or remove floating classroom videos in the Video Moments section."
        saving={saving}
        hasChanges={hasChanges}
        onSave={() => onSave('videoBubbles', bubbles)}
        onReset={() => onReset('videoBubbles')}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <ViewToggle mode={viewMode} onChange={setViewMode} />
        <button
          type="button"
          onClick={() => setAddOpen(true)}
          className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#EFF6FF] px-4 text-xs font-semibold text-[#1E40AF] hover:bg-[#DBEAFE] cursor-pointer"
        >
          <Plus size={15} />
          <span>Add Video Bubble</span>
        </button>
      </div>

      <AddMediaModal
        open={addOpen}
        heading="Add Video Bubble"
        accept="video/mp4,video/webm,video/quicktime"
        hint="Recommended: Square or Vertical MP4 / WebM video (max 25 MB)"
        onClose={() => setAddOpen(false)}
        onAddItems={handleAddBubbles}
        onToast={onToast}
      />

      {viewMode === 'table' ? (
        <div className="rounded-2xl border border-slate-200 bg-white overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-[#F8FAFC] text-xs font-semibold uppercase tracking-wider text-[#536274]">
                <th className="px-4 py-3">Video</th>
                <th className="px-4 py-3">Label</th>
                <th className="px-4 py-3">Size</th>
                <th className="px-4 py-3">Ring Color</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {bubbles.map((b, idx) => (
                <tr key={b.id || idx} className="hover:bg-[#F8FAFC]">
                  <td className="px-4 py-2.5">
                    <MediaThumb src={b.src} type="video" />
                  </td>
                  <td className="px-4 py-2.5 font-semibold text-[#0F172A]">
                    {b.title || `Bubble #${idx + 1}`}
                  </td>
                  <td className="px-4 py-2.5 text-xs text-[#334155] capitalize">{b.size}</td>
                  <td className="px-4 py-2.5">
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#536274]">
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-slate-200"
                        style={{ backgroundColor: b.color || '#4361EE' }}
                      />
                      <span>{b.color}</span>
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setEditIdx(idx)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#1E40AF] hover:bg-[#EFF6FF] cursor-pointer"
                      >
                        <Pencil size={13} />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteBubble(idx)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 size={13} />
                        <span>Delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {bubbles.map((b, idx) => (
            <div
              key={b.id || idx}
              className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#536274]">
                  Bubble #{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() => deleteBubble(idx)}
                  className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 size={14} />
                  <span>Delete</span>
                </button>
              </div>

              <MediaField
                label="Video File (MP4 / WebM)"
                value={b.src}
                mediaType="video"
                accept="video/mp4,video/webm,video/quicktime"
                onChange={(url) => updateBubble(idx, { src: url })}
                onToast={onToast}
              />

              <div className="grid grid-cols-3 gap-2.5">
                <input
                  type="text"
                  value={b.title || ''}
                  onChange={(e) => updateBubble(idx, { title: e.target.value })}
                  placeholder="Bubble label"
                  className="col-span-2 h-9 rounded-xl border border-slate-300 px-3 text-xs"
                />
                <select
                  value={b.size || 'medium'}
                  onChange={(e) => updateBubble(idx, { size: e.target.value })}
                  className="h-9 rounded-xl border border-slate-300 px-2 text-xs bg-white"
                >
                  <option value="large">Large</option>
                  <option value="medium">Medium</option>
                  <option value="small">Small</option>
                </select>
              </div>

              <div className="flex items-center gap-3">
                <label className="text-xs font-semibold text-[#334155]">Ring Color</label>
                <input
                  type="color"
                  value={b.color || '#4361EE'}
                  onChange={(e) => updateBubble(idx, { color: e.target.value })}
                  className="h-8 w-12 rounded border border-slate-300 cursor-pointer"
                />
                <span className="text-xs text-[#536274]">{b.color}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <EditModal
        open={Boolean(editingBubble)}
        title={`Edit ${editingBubble?.title || 'Video Bubble'}`}
        onClose={() => setEditIdx(null)}
      >
        {editingBubble && (
          <div className="space-y-3.5">
            <MediaField
              label="Video File (MP4 / WebM)"
              value={editingBubble.src}
              mediaType="video"
              accept="video/mp4,video/webm,video/quicktime"
              onChange={(url) => updateBubble(editIdx, { src: url })}
              onToast={onToast}
            />
            <div className="grid grid-cols-3 gap-2.5">
              <input
                type="text"
                value={editingBubble.title || ''}
                onChange={(e) => updateBubble(editIdx, { title: e.target.value })}
                placeholder="Bubble label"
                className="col-span-2 h-10 rounded-xl border border-slate-300 px-3 text-sm"
              />
              <select
                value={editingBubble.size || 'medium'}
                onChange={(e) => updateBubble(editIdx, { size: e.target.value })}
                className="h-10 rounded-xl border border-slate-300 px-2 text-sm bg-white"
              >
                <option value="large">Large</option>
                <option value="medium">Medium</option>
                <option value="small">Small</option>
              </select>
            </div>
            <div className="flex items-center gap-3">
              <label className="text-xs font-semibold text-[#334155]">Ring Color</label>
              <input
                type="color"
                value={editingBubble.color || '#4361EE'}
                onChange={(e) => updateBubble(editIdx, { color: e.target.value })}
                className="h-8 w-12 rounded border border-slate-300 cursor-pointer"
              />
            </div>
          </div>
        )}
      </EditModal>
    </div>
  )
}

function EventsEditor({ data, saving, onSave, onReset, onToast }) {
  const [events, setEvents] = useState(data)
  const [viewMode, setViewMode] = useState('table')
  const [openEventId, setOpenEventId] = useState(null)
  const [targetEventIdx, setTargetEventIdx] = useState(null)
  const [editMedia, setEditMedia] = useState(null) // { evIdx, mIdx }
  useEffect(() => setEvents(data), [data])

  const addEvent = () => {
    const id = `event-${Date.now()}`
    setEvents((list) => [
      {
        id,
        title: 'New Celebration Event',
        subtitle: 'Joyful moments and activities at NexGen.',
        themeColor: '#2563EB',
        bgColor: 'bg-[#EFF6FF]',
        borderColor: 'border-[#BFDBFE]',
        iconBg: 'bg-[#BFDBFE]/70 text-[#2563EB]',
        rayColor: '#60A5FA',
        iconType: 'palette',
        photos: [],
      },
      ...list,
    ])
    setOpenEventId(id)
    onToast?.('Event added — click "Save Changes" to publish on website.')
  }

  const updateEvent = (idx, patch) => {
    setEvents((list) => list.map((ev, i) => (i === idx ? { ...ev, ...patch } : ev)))
  }

  const deleteEvent = (idx) => {
    setEvents((list) => list.filter((_, i) => i !== idx))
  }

  const handleAddEventMediaItems = (newItems) => {
    if (targetEventIdx === null) return
    const mapped = newItems.map((m, idx) => ({
      id: `ev-media-${Date.now()}-${idx}`,
      type: m.type || 'image',
      src: m.src,
      title: m.title || 'Event Moment',
      caption: 'Captured at NexGen Playway.',
    }))
    setEvents((list) =>
      list.map((ev, i) =>
        i === targetEventIdx
          ? { ...ev, photos: [...mapped, ...(ev.photos || [])] }
          : ev
      )
    )
  }

  const updateEventMedia = (evIdx, mediaIdx, patch) => {
    setEvents((list) =>
      list.map((ev, i) =>
        i === evIdx
          ? {
              ...ev,
              photos: ev.photos.map((m, mi) => (mi === mediaIdx ? { ...m, ...patch } : m)),
            }
          : ev
      )
    )
  }

  const deleteEventMedia = (evIdx, mediaIdx) => {
    setEvents((list) =>
      list.map((ev, i) =>
        i === evIdx
          ? { ...ev, photos: ev.photos.filter((_, mi) => mi !== mediaIdx) }
          : ev
      )
    )
    if (editMedia?.evIdx === evIdx && editMedia?.mIdx === mediaIdx) setEditMedia(null)
  }

  const activeMediaItem =
    editMedia !== null ? events[editMedia.evIdx]?.photos?.[editMedia.mIdx] : null

  const openEventIndex = openEventId ? events.findIndex((e) => e.id === openEventId) : -1
  const openEvent = openEventIndex !== -1 ? events[openEventIndex] : null
  const hasChanges = JSON.stringify(events) !== JSON.stringify(data)

  return (
    <div className="flex flex-col gap-6">
      <SectionToolbar
        title={openEvent ? openEvent.title : 'Events & Celebrations'}
        subtitle={
          openEvent
            ? 'Edit event details and manage every photo and video inside this celebration.'
            : 'Click Edit & Media on any celebration below to manage its photos and videos.'
        }
        saving={saving}
        hasChanges={hasChanges}
        onSave={() => onSave('events', events)}
        onReset={() => onReset('events')}
      />

      <AddMediaModal
        open={targetEventIdx !== null}
        heading="Add Event Photo or Video"
        onClose={() => setTargetEventIdx(null)}
        onAddItems={handleAddEventMediaItems}
        onToast={onToast}
      />

      {!openEvent ? (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-medium text-[#536274]">
              {events.length} celebrations
            </span>
            <button
              type="button"
              onClick={addEvent}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#EFF6FF] px-4 text-xs font-semibold text-[#1E40AF] hover:bg-[#DBEAFE] cursor-pointer"
            >
              <Plus size={15} />
              <span>Add Event Category</span>
            </button>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-[#F8FAFC] text-xs font-semibold uppercase tracking-wider text-[#536274]">
                  <th className="px-4 py-3">Event</th>
                  <th className="px-4 py-3">Subtitle</th>
                  <th className="px-4 py-3">Media</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {events.map((ev, evIdx) => (
                  <tr
                    key={ev.id || evIdx}
                    onClick={() => setOpenEventId(ev.id)}
                    className="hover:bg-[#EFF6FF]/50 transition cursor-pointer"
                  >
                    <td className="px-4 py-3 font-semibold text-[#0F172A]">
                      <span className="inline-flex items-center gap-2">
                        <span
                          className="h-3 w-3 rounded-full shrink-0"
                          style={{ backgroundColor: ev.themeColor || '#2563EB' }}
                        />
                        <span>{ev.title}</span>
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#536274] max-w-xs truncate">
                      {ev.subtitle}
                    </td>
                    <td className="px-4 py-3 text-xs text-[#334155]">
                      {ev.photos?.length || 0} items
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div
                        className="inline-flex items-center gap-1.5"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          onClick={() => setOpenEventId(ev.id)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#1E40AF] hover:bg-[#EFF6FF] cursor-pointer"
                        >
                          <Pencil size={13} />
                          <span>Edit &amp; Media</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteEvent(evIdx)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 size={13} />
                          <span>Delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <button
              type="button"
              onClick={() => setOpenEventId(null)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-3.5 py-2 text-xs font-semibold text-[#1E40AF] hover:bg-[#DBEAFE] transition cursor-pointer"
            >
              <ArrowLeft size={14} />
              <span>Back to All Events</span>
            </button>
            <ViewToggle mode={viewMode} onChange={setViewMode} />
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-[#334155] mb-1">
                Event Title
              </label>
              <input
                type="text"
                value={openEvent.title}
                onChange={(e) => updateEvent(openEventIndex, { title: e.target.value })}
                className="h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#334155] mb-1">
                Subtitle
              </label>
              <input
                type="text"
                value={openEvent.subtitle}
                onChange={(e) => updateEvent(openEventIndex, { subtitle: e.target.value })}
                className="h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#334155] mb-1">
                Theme Color
              </label>
              <input
                type="color"
                value={openEvent.themeColor || '#2563EB'}
                onChange={(e) => updateEvent(openEventIndex, { themeColor: e.target.value })}
                className="h-10 w-16 rounded-xl border border-slate-300 bg-white p-1 cursor-pointer"
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#536274]">
              Photos &amp; Videos ({openEvent.photos?.length || 0})
            </h4>
            <button
              type="button"
              onClick={() => setTargetEventIdx(openEventIndex)}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#2563EB] px-3.5 text-xs font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
            >
              <Plus size={14} />
              <span>Add Photo / Video</span>
            </button>
          </div>

          {viewMode === 'table' ? (
            <div className="rounded-xl border border-slate-200 overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-[#F8FAFC] text-xs font-semibold uppercase tracking-wider text-[#536274]">
                    <th className="px-4 py-2.5">Preview</th>
                    <th className="px-4 py-2.5">Title</th>
                    <th className="px-4 py-2.5">Type</th>
                    <th className="px-4 py-2.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {(openEvent.photos || []).map((media, mIdx) => (
                    <tr key={media.id || `${media.src}-${mIdx}`} className="hover:bg-[#F8FAFC]">
                      <td className="px-4 py-2">
                        <MediaThumb src={media.src} type={media.type} />
                      </td>
                      <td className="px-4 py-2">
                        <div className="font-semibold text-[#0F172A] text-xs">
                          {media.title || `Item #${mIdx + 1}`}
                        </div>
                        <div className="text-[11px] text-[#536274] truncate max-w-xs">
                          {media.caption}
                        </div>
                      </td>
                      <td className="px-4 py-2 text-xs text-[#536274] capitalize">
                        {media.type || 'image'}
                      </td>
                      <td className="px-4 py-2 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setEditMedia({ evIdx: openEventIndex, mIdx })}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-[#1E40AF] hover:bg-[#EFF6FF] cursor-pointer"
                          >
                            <Pencil size={12} />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteEventMedia(openEventIndex, mIdx)}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
                          >
                            <Trash2 size={12} />
                            <span>Delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {(openEvent.photos || []).map((media, mIdx) => (
                <div
                  key={media.id || `${media.src}-${mIdx}`}
                  className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E40AF]">
                      {media.type === 'video' ? <Video size={13} /> : <ImageIcon size={13} />}
                      <span>Item #{mIdx + 1}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => deleteEventMedia(openEventIndex, mIdx)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                    >
                      <Trash2 size={13} />
                      <span>Remove</span>
                    </button>
                  </div>

                  <MediaField
                    label="Media File"
                    value={media.src}
                    mediaType={media.type || 'auto'}
                    onChange={(url, detectedType) =>
                      updateEventMedia(openEventIndex, mIdx, { src: url, type: detectedType })
                    }
                    onToast={onToast}
                  />

                  <input
                    type="text"
                    value={media.title || ''}
                    onChange={(e) =>
                      updateEventMedia(openEventIndex, mIdx, { title: e.target.value })
                    }
                    placeholder="Title"
                    className="h-9 w-full rounded-xl border border-slate-300 px-3 text-xs"
                  />
                  <input
                    type="text"
                    value={media.caption || ''}
                    onChange={(e) =>
                      updateEventMedia(openEventIndex, mIdx, { caption: e.target.value })
                    }
                    placeholder="Caption"
                    className="h-9 w-full rounded-xl border border-slate-300 px-3 text-xs"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <EditModal
        open={Boolean(activeMediaItem)}
        title={`Edit ${activeMediaItem?.title || 'Event Media'}`}
        onClose={() => setEditMedia(null)}
      >
        {activeMediaItem && (
          <div className="space-y-3.5">
            <MediaField
              label="Photo or Video"
              value={activeMediaItem.src}
              mediaType={activeMediaItem.type || 'auto'}
              onChange={(url, detectedType) =>
                updateEventMedia(editMedia.evIdx, editMedia.mIdx, {
                  src: url,
                  type: detectedType,
                })
              }
              onToast={onToast}
            />
            <div>
              <label className="block text-xs font-semibold text-[#334155] mb-1">Title</label>
              <input
                type="text"
                value={activeMediaItem.title || ''}
                onChange={(e) =>
                  updateEventMedia(editMedia.evIdx, editMedia.mIdx, { title: e.target.value })
                }
                className="h-10 w-full rounded-xl border border-slate-300 px-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#334155] mb-1">Caption</label>
              <textarea
                rows={2}
                value={activeMediaItem.caption || ''}
                onChange={(e) =>
                  updateEventMedia(editMedia.evIdx, editMedia.mIdx, { caption: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 p-2.5 text-sm"
              />
            </div>
          </div>
        )}
      </EditModal>
    </div>
  )
}

function ParentSpeakEditor({ data, saving, onSave, onReset, onToast }) {
  const [ps, setPs] = useState(data)
  const [activeTab, setActiveTab] = useState('videos')
  const [viewMode, setViewMode] = useState('table')
  const [addVideoOpen, setAddVideoOpen] = useState(false)
  const [editVideoIdx, setEditVideoIdx] = useState(null)
  const [editQuoteIdx, setEditQuoteIdx] = useState(null)
  useEffect(() => setPs(data), [data])

  const addTestimonial = () => {
    setPs((prev) => ({
      ...prev,
      testimonials: [
        {
          id: `test-${Date.now()}`,
          quote: 'Wonderful teachers and joyful learning environment!',
          author: 'Happy Parent',
          role: 'Parent · Mandi Gobindgarh',
        },
        ...(prev.testimonials || []),
      ],
    }))
    setEditQuoteIdx(0)
  }

  const updateTestimonial = (idx, patch) => {
    setPs((prev) => ({
      ...prev,
      testimonials: prev.testimonials.map((t, i) => (i === idx ? { ...t, ...patch } : t)),
    }))
  }

  const deleteTestimonial = (idx) => {
    setPs((prev) => ({
      ...prev,
      testimonials: prev.testimonials.filter((_, i) => i !== idx),
    }))
    if (editQuoteIdx === idx) setEditQuoteIdx(null)
  }

  const handleAddVideoStories = (newItems) => {
    const mapped = newItems.map((m, idx) => ({
      id: `vid-${Date.now()}-${idx}`,
      src: m.src,
      poster: '',
      roleLabel: m.title || 'Happy Parent',
      shortQuote: '',
      longQuote: '',
      accent: '#42A5F5',
    }))
    setPs((prev) => ({
      ...prev,
      videoStories: [...mapped, ...(prev.videoStories || [])],
    }))
  }

  const updateVideoStory = (idx, patch) => {
    setPs((prev) => ({
      ...prev,
      videoStories: prev.videoStories.map((v, i) => (i === idx ? { ...v, ...patch } : v)),
    }))
  }

  const deleteVideoStory = (idx) => {
    setPs((prev) => ({
      ...prev,
      videoStories: prev.videoStories.filter((_, i) => i !== idx),
    }))
    if (editVideoIdx === idx) setEditVideoIdx(null)
  }

  const editingVideo = editVideoIdx !== null ? ps.videoStories?.[editVideoIdx] : null
  const editingQuote = editQuoteIdx !== null ? ps.testimonials?.[editQuoteIdx] : null
  const hasChanges = JSON.stringify(ps) !== JSON.stringify(data)

  return (
    <div className="flex flex-col gap-6">
      <SectionToolbar
        title="Parent Speak"
        subtitle="Manage the written testimonial cloud and parent story videos shown on the website."
        saving={saving}
        hasChanges={hasChanges}
        onSave={() => onSave('parentSpeak', ps)}
        onReset={() => onReset('parentSpeak')}
      />

      <AddMediaModal
        open={addVideoOpen}
        heading="Add Parent Video Story"
        accept="video/mp4,video/webm,video/quicktime"
        hint="Recommended: Vertical 9:16 MP4 (1080 × 1920 px, max 25 MB)"
        onClose={() => setAddVideoOpen(false)}
        onAddItems={handleAddVideoStories}
        onToast={onToast}
      />

      {/* Section Tabs + View Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
          <button
            type="button"
            onClick={() => setActiveTab('videos')}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
              activeTab === 'videos'
                ? 'bg-[#2563EB] text-white'
                : 'text-[#536274] hover:bg-slate-100'
            }`}
          >
            Parent Video Stories ({ps.videoStories?.length || 0})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('quotes')}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
              activeTab === 'quotes'
                ? 'bg-[#2563EB] text-white'
                : 'text-[#536274] hover:bg-slate-100'
            }`}
          >
            Written Testimonials ({ps.testimonials?.length || 0})
          </button>
        </div>

        <div className="flex items-center gap-2.5">
          <ViewToggle mode={viewMode} onChange={setViewMode} />
          {activeTab === 'videos' ? (
            <button
              type="button"
              onClick={() => setAddVideoOpen(true)}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#EFF6FF] px-4 text-xs font-semibold text-[#1E40AF] hover:bg-[#DBEAFE] cursor-pointer"
            >
              <Plus size={15} />
              <span>Add Video Story</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={addTestimonial}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#EFF6FF] px-4 text-xs font-semibold text-[#1E40AF] hover:bg-[#DBEAFE] cursor-pointer"
            >
              <Plus size={15} />
              <span>Add Quote</span>
            </button>
          )}
        </div>
      </div>

      {/* Video Stories */}
      {activeTab === 'videos' &&
        (viewMode === 'table' ? (
          <div className="rounded-2xl border border-slate-200 bg-white overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-[#F8FAFC] text-xs font-semibold uppercase tracking-wider text-[#536274]">
                  <th className="px-4 py-3">Video</th>
                  <th className="px-4 py-3">Label</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {(ps.videoStories || []).map((v, idx) => (
                  <tr key={v.id || idx} className="hover:bg-[#F8FAFC]">
                    <td className="px-4 py-2.5">
                      <MediaThumb src={v.poster || v.src} type={v.poster ? 'image' : 'video'} />
                    </td>
                    <td className="px-4 py-2.5 font-semibold text-[#0F172A]">
                      {v.roleLabel || `Story #${idx + 1}`}
                    </td>
                    <td className="px-4 py-2.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setEditVideoIdx(idx)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#1E40AF] hover:bg-[#EFF6FF] cursor-pointer"
                        >
                          <Pencil size={13} />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteVideoStory(idx)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 size={13} />
                          <span>Delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {(ps.videoStories || []).map((v, idx) => (
              <div
                key={v.id || idx}
                className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#536274]">
                    Video Story #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => deleteVideoStory(idx)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                  >
                    <Trash2 size={13} />
                    <span>Delete</span>
                  </button>
                </div>

                <MediaField
                  label="Story Video (MP4/WebM)"
                  value={v.src}
                  mediaType="video"
                  accept="video/mp4,video/webm,video/quicktime"
                  onChange={(url) => updateVideoStory(idx, { src: url })}
                  onToast={onToast}
                />

                <MediaField
                  label="Cover Thumbnail (Optional)"
                  value={v.poster}
                  mediaType="image"
                  accept="image/*"
                  onChange={(url) => updateVideoStory(idx, { poster: url })}
                  onToast={onToast}
                />

                <input
                  type="text"
                  value={v.roleLabel || ''}
                  onChange={(e) => updateVideoStory(idx, { roleLabel: e.target.value })}
                  placeholder="Label (e.g. Happy Parent)"
                  className="h-9 w-full rounded-xl border border-slate-300 px-3 text-xs"
                />
              </div>
            ))}
          </div>
        ))}

      {/* Written Testimonials */}
      {activeTab === 'quotes' &&
        (viewMode === 'table' ? (
          <div className="rounded-2xl border border-slate-200 bg-white overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-[#F8FAFC] text-xs font-semibold uppercase tracking-wider text-[#536274]">
                  <th className="px-4 py-3">Author</th>
                  <th className="px-4 py-3">Role</th>
                  <th className="px-4 py-3">Quote</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {(ps.testimonials || []).map((t, idx) => (
                  <tr key={t.id || idx} className="hover:bg-[#F8FAFC]">
                    <td className="px-4 py-2.5 font-semibold text-[#0F172A]">{t.author}</td>
                    <td className="px-4 py-2.5 text-xs text-[#334155]">{t.role}</td>
                    <td className="px-4 py-2.5 text-xs text-[#536274] max-w-sm truncate">
                      {t.quote}
                    </td>
                    <td className="px-4 py-2.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setEditQuoteIdx(idx)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#1E40AF] hover:bg-[#EFF6FF] cursor-pointer"
                        >
                          <Pencil size={13} />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteTestimonial(idx)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 size={13} />
                          <span>Delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {(ps.testimonials || []).map((t, idx) => (
              <div
                key={t.id || idx}
                className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E40AF]">
                    <MessageSquare size={13} />
                    <span>Quote #{idx + 1}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => deleteTestimonial(idx)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                  >
                    <Trash2 size={13} />
                    <span>Delete</span>
                  </button>
                </div>

                <textarea
                  rows={3}
                  value={t.quote || ''}
                  onChange={(e) => updateTestimonial(idx, { quote: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 p-2.5 text-xs"
                />
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={t.author || ''}
                    onChange={(e) => updateTestimonial(idx, { author: e.target.value })}
                    placeholder="Parent name"
                    className="h-9 rounded-xl border border-slate-300 px-3 text-xs"
                  />
                  <input
                    type="text"
                    value={t.role || ''}
                    onChange={(e) => updateTestimonial(idx, { role: e.target.value })}
                    placeholder="Role / City"
                    className="h-9 rounded-xl border border-slate-300 px-3 text-xs"
                  />
                </div>
              </div>
            ))}
          </div>
        ))}

      <EditModal
        open={Boolean(editingVideo)}
        title="Edit Video Story"
        onClose={() => setEditVideoIdx(null)}
      >
        {editingVideo && (
          <div className="space-y-3.5">
            <MediaField
              label="Story Video (MP4/WebM)"
              value={editingVideo.src}
              mediaType="video"
              accept="video/mp4,video/webm,video/quicktime"
              hint="Recommended: Vertical 9:16 MP4 (1080 × 1920 px, max 25 MB)"
              onChange={(url) => updateVideoStory(editVideoIdx, { src: url })}
              onToast={onToast}
            />
            <MediaField
              label="Cover Thumbnail (Optional)"
              value={editingVideo.poster}
              mediaType="image"
              accept="image/*"
              hint="Recommended: 720 × 1280 px (9:16 Portrait, max 5 MB)"
              onChange={(url) => updateVideoStory(editVideoIdx, { poster: url })}
              onToast={onToast}
            />
            <div>
              <label className="block text-xs font-semibold text-[#334155] mb-1">
                Badge Label
              </label>
              <input
                type="text"
                value={editingVideo.roleLabel || ''}
                onChange={(e) => updateVideoStory(editVideoIdx, { roleLabel: e.target.value })}
                placeholder="e.g. Happy Parent"
                className="h-10 w-full rounded-xl border border-slate-300 px-3 text-sm"
              />
            </div>
          </div>
        )}
      </EditModal>

      <EditModal
        open={Boolean(editingQuote)}
        title="Edit Parent Quote"
        onClose={() => setEditQuoteIdx(null)}
      >
        {editingQuote && (
          <div className="space-y-3.5">
            <textarea
              rows={4}
              value={editingQuote.quote || ''}
              onChange={(e) => updateTestimonial(editQuoteIdx, { quote: e.target.value })}
              className="w-full rounded-xl border border-slate-300 p-3 text-sm"
            />
            <div className="grid grid-cols-2 gap-2.5">
              <input
                type="text"
                value={editingQuote.author || ''}
                onChange={(e) => updateTestimonial(editQuoteIdx, { author: e.target.value })}
                placeholder="Parent name"
                className="h-10 rounded-xl border border-slate-300 px-3 text-sm"
              />
              <input
                type="text"
                value={editingQuote.role || ''}
                onChange={(e) => updateTestimonial(editQuoteIdx, { role: e.target.value })}
                placeholder="Role / City"
                className="h-10 rounded-xl border border-slate-300 px-3 text-sm"
              />
            </div>
          </div>
        )}
      </EditModal>
    </div>
  )
}

function SettingsEditor({ data, saving, onSave, onReset }) {
  const [contact, setContact] = useState(data)
  useEffect(() => setContact(data), [data])

  const fields = [
    { key: 'phone1', label: 'Primary Phone' },
    { key: 'phone2', label: 'Secondary Phone' },
    { key: 'founder', label: 'Founder & Educator' },
    { key: 'instagramHandle', label: 'Instagram Handle' },
    { key: 'address', label: 'School Address', wide: true },
    { key: 'whatsappLink', label: 'WhatsApp Link', wide: true },
    { key: 'instagram', label: 'Instagram URL', wide: true },
    { key: 'directionsLink', label: 'Google Maps Directions Link', wide: true },
  ]

  const hasChanges = JSON.stringify(contact) !== JSON.stringify(data)

  return (
    <div className="flex flex-col gap-6">
      <SectionToolbar
        title="Contact & Site Settings"
        subtitle="Update phone numbers, campus address, Instagram handle, and WhatsApp links."
        saving={saving}
        hasChanges={hasChanges}
        onSave={() =>
          onSave('contact', {
            ...contact,
            phone1Tel: `tel:+91${String(contact.phone1 || '').replace(/\D/g, '')}`,
            phone2Tel: `tel:+91${String(contact.phone2 || '').replace(/\D/g, '')}`,
          })
        }
        onReset={() => onReset('contact')}
      />

      <div className="rounded-2xl border border-slate-200 bg-white p-6 grid gap-4 md:grid-cols-2">
        {fields.map((f) => (
          <div key={f.key} className={f.wide ? 'md:col-span-2' : ''}>
            <label className="block text-xs font-semibold text-[#334155] mb-1">
              {f.label}
            </label>
            <input
              type="text"
              value={contact[f.key] || ''}
              onChange={(e) => setContact((prev) => ({ ...prev, [f.key]: e.target.value }))}
              className="h-10 w-full rounded-xl border border-slate-300 px-3 text-sm"
            />
          </div>
        ))}
      </div>
    </div>
  )
}

function UsersRolesView() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-fredoka text-[28px] font-semibold leading-tight text-[#1E293B]">
          Users, Roles &amp; Activity
        </h1>
        <p className="mt-1 text-sm text-[#536274]">
          Staff access and recent website updates.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#1E40AF]">
            <ShieldCheck size={17} />
            <span>Primary Admin Account</span>
          </div>
          <p className="text-sm text-[#1E293B] font-semibold">Sonia Arya (Owner)</p>
          <p className="text-xs text-[#536274]">
            Full access to update all website photos, videos, programs, events, and contact details.
          </p>
          <div className="flex items-center gap-2 text-xs font-medium text-[#3F6212] bg-[#ECFCCB]/60 rounded-xl px-3 py-2">
            <CheckCircle2 size={15} />
            <span>Secure staff sign-in active</span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
          <h2 className="font-fredoka text-lg font-semibold text-[#1E293B]">
            Recent Activity
          </h2>
          <div className="space-y-3">
            {TEAM_ACTIVITY.map((item) => (
              <div key={item.id} className="text-xs text-[#536274]">
                <strong className="text-[#1E293B] font-semibold">{item.actor}</strong>{' '}
                {item.action} · <span className="text-[#94A3B8]">{item.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ContentCrudPage({
  sectionId,
  siteContent,
  saving,
  onSaveSection,
  onResetSection,
  onToast,
}) {
  if (!siteContent) return null

  if (sectionId === 'hero') {
    return (
      <HeroEditor
        data={siteContent.hero}
        saving={saving}
        onSave={onSaveSection}
        onReset={onResetSection}
        onToast={onToast}
      />
    )
  }
  if (sectionId === 'programs') {
    return (
      <ProgramsEditor
        data={siteContent.programs}
        saving={saving}
        onSave={onSaveSection}
        onReset={onResetSection}
        onToast={onToast}
      />
    )
  }
  if (sectionId === 'gallery') {
    return (
      <GalleryEditor
        data={siteContent.gallery}
        categoriesProp={siteContent.galleryCategories}
        saving={saving}
        onSave={onSaveSection}
        onReset={onResetSection}
        onToast={onToast}
      />
    )
  }
  if (sectionId === 'video-bubbles') {
    return (
      <VideoBubblesEditor
        data={siteContent.videoBubbles}
        saving={saving}
        onSave={onSaveSection}
        onReset={onResetSection}
        onToast={onToast}
      />
    )
  }
  if (sectionId === 'events') {
    return (
      <EventsEditor
        data={siteContent.events}
        saving={saving}
        onSave={onSaveSection}
        onReset={onResetSection}
        onToast={onToast}
      />
    )
  }
  if (sectionId === 'parent-speak') {
    return (
      <ParentSpeakEditor
        data={siteContent.parentSpeak}
        saving={saving}
        onSave={onSaveSection}
        onReset={onResetSection}
        onToast={onToast}
      />
    )
  }
  if (sectionId === 'settings') {
    return (
      <SettingsEditor
        data={siteContent.contact}
        saving={saving}
        onSave={onSaveSection}
        onReset={onResetSection}
      />
    )
  }
  return <UsersRolesView />
}
