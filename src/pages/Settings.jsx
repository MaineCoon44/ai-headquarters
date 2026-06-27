import React from 'react'

const settings = [
  { section: 'Brand', items: [
    { label: 'Primary Brand', value: "Foreman's Toolbox" },
    { label: 'Developer Handle', value: 'BadCircuit' },
    { label: 'Flagship App', value: 'Daily Operations (SiteForge)' },
    { label: 'Slogan', value: 'Built for the Field. By the Field.' },
  ]},
  { section: 'Domains', items: [
    { label: 'Primary Domain', value: 'foremanstoolbox.com' },
    { label: 'App Domain', value: 'siteforge.space' },
    { label: 'DNS Provider', value: 'Wix (migrating to Cloudflare)' },
    { label: 'Base44 CNAME Target', value: 'proxy.base44.app' },
  ]},
  { section: 'Email', items: [
    { label: 'Email Provider', value: 'Resend' },
    { label: 'From Address', value: 'reports@foremanstoolbox.com' },
    { label: 'DKIM Status', value: 'Verified ✓' },
    { label: 'SPF Status', value: 'Pending' },
    { label: 'MX Status', value: 'Pending' },
  ]},
  { section: 'Weather', items: [
    { label: 'API Provider', value: 'Open-Meteo (free)' },
    { label: 'Default Zip', value: '98828 — Malaga, WA' },
  ]},
]

export default function Settings() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-white text-xl font-semibold">Settings</h2>
        <p className="text-slate-500 text-sm mt-1">System configuration and environment overview</p>
      </div>

      <div className="space-y-4">
        {settings.map((section) => (
          <div key={section.section} className="bg-[#1a2744] border border-white/10 rounded-xl overflow-hidden">
            <div className="px-5 py-3 border-b border-white/10">
              <h3 className="text-[#c9921a] font-semibold text-sm">{section.section}</h3>
            </div>
            <div className="divide-y divide-white/5">
              {section.items.map((item) => (
                <div key={item.label} className="flex items-center justify-between px-5 py-3">
                  <span className="text-slate-400 text-sm">{item.label}</span>
                  <span className="text-slate-200 text-sm font-medium">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
