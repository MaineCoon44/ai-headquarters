import React from 'react'

const items = [
  { title: 'NEC 2023 — Article 210', category: 'Code Reference', added: '2026-06-24' },
  { title: 'NEC 2023 — Article 230', category: 'Code Reference', added: '2026-06-24' },
  { title: 'OSHA 29 CFR 1926 — Construction Standards', category: 'Safety', added: '2026-06-20' },
  { title: 'Foreman\'s Toolbox Brand Guide', category: 'Brand', added: '2026-06-14' },
  { title: 'Daily Operations Feature Spec v1', category: 'Product', added: '2026-06-13' },
  { title: 'AI Code Assistant Disclosure PDF', category: 'Compliance', added: '2026-06-14' },
  { title: 'IBEW Labor Terminology Reference', category: 'Industry', added: '2026-06-12' },
  { title: 'SiteForge GF Rollup Requirements', category: 'Product', added: '2026-05-26' },
]

const categoryColors = {
  'Code Reference': 'text-blue-400 border-blue-400/20 bg-blue-400/10',
  'Safety': 'text-red-400 border-red-400/20 bg-red-400/10',
  'Brand': 'text-[#c9921a] border-[#c9921a]/20 bg-[#c9921a]/10',
  'Product': 'text-purple-400 border-purple-400/20 bg-purple-400/10',
  'Compliance': 'text-yellow-400 border-yellow-400/20 bg-yellow-400/10',
  'Industry': 'text-emerald-400 border-emerald-400/20 bg-emerald-400/10',
}

export default function Knowledge() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-white text-xl font-semibold">Knowledge Base</h2>
        <p className="text-slate-500 text-sm mt-1">Indexed documents available to AI agents</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {items.map((item, i) => (
          <div key={i} className="bg-[#1a2744] border border-white/10 rounded-xl p-4 flex items-start justify-between gap-4">
            <div>
              <p className="text-slate-200 text-sm font-medium">{item.title}</p>
              <p className="text-slate-500 text-xs mt-1">{item.added}</p>
            </div>
            <span className={`text-xs px-2 py-0.5 rounded-full border shrink-0 ${categoryColors[item.category]}`}>
              {item.category}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
