import { useState } from 'react'
import { Lock, Eye, EyeOff, ArrowRight, ShieldCheck } from 'lucide-react'

export default function AdminLogin({ onLogin }) {
  const [email, setEmail] = useState('sonia@nexgenpreschool.com')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email.trim() || !password.trim()) {
      setError('Please enter your email and passcode.')
      return
    }

    setError('')
    setSubmitting(true)
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          email: email.trim(),
          password: password,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.ok) {
        setError(data.error || 'Sign in failed. Please try again.')
        return
      }
      onLogin(data.user)
    } catch {
      setError('Network error while signing in. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F8FAFC] via-[#EFF6FF] to-[#F8FAFC] flex items-center justify-center p-4 font-sans text-[#0F172A]">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 sm:p-8 shadow-[0_14px_40px_rgba(15,23,42,0.06)]">
        {/* Brand Header */}
        <div className="flex items-center gap-3 mb-6">
          <img
            src="/assets/logo/logo.png"
            alt="NexGen Playway & Academy"
            className="h-11 w-11 rounded-xl border border-slate-100 bg-white object-contain p-1"
          />
          <div>
            <h1 className="font-fredoka text-xl font-semibold text-[#1E293B] leading-tight">
              NexGen Staff Portal
            </h1>
            <p className="text-xs text-[#536274]">NexGen Playway &amp; Academy</p>
          </div>
        </div>

        <div className="mb-6 flex items-center gap-2 rounded-xl bg-[#EFF6FF] px-3.5 py-2.5 text-xs font-medium text-[#1E40AF]">
          <ShieldCheck size={16} className="shrink-0" />
          <span>Authorized school staff only. Sign in to manage enquiries and site content.</span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="admin-email" className="block text-xs font-semibold text-[#334155] mb-1.5">
              Staff Email
            </label>
            <input
              id="admin-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="sonia@nexgenpreschool.com"
              className="w-full h-11 rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-[#0F172A] outline-none transition focus:border-[#2563EB] focus:ring-2 focus:ring-[#93C5FD]/40"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-xs font-semibold text-[#334155] mb-1.5">
              Passcode
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPw ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter passcode (e.g. nexgen2026)"
                className="w-full h-11 rounded-xl border border-slate-300 bg-white pl-3.5 pr-11 text-sm text-[#0F172A] outline-none transition focus:border-[#2563EB] focus:ring-2 focus:ring-[#93C5FD]/40"
              />
              <button
                type="button"
                onClick={() => setShowPw((v) => !v)}
                aria-label={showPw ? 'Hide passcode' : 'Show passcode'}
                className="absolute right-2 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {error && (
            <p className="rounded-xl bg-red-50 px-3 py-2 text-xs font-medium text-red-700 border border-red-200">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full h-11 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white text-sm font-semibold flex items-center justify-center gap-2 transition shadow-sm cursor-pointer"
          >
            <Lock size={15} />
            <span>{submitting ? 'Verifying...' : 'Sign In to Dashboard'}</span>
            <ArrowRight size={15} />
          </button>
        </form>

        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-[#536274]">
          <span>NexGen Staff Access</span>
          <a href="/" className="font-medium text-[#1D4ED8] hover:underline">
            Back to Website
          </a>
        </div>
      </div>
    </div>
  )
}
