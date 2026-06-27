import React from 'react'

const stats = [
  { label: 'Active Agents', value: '3', sub: 'Rex · Lila · GF Bot', color: 'text-emerald-400' },
  { label: 'Automations Running', value: '7', sub: 'Scheduled & triggered', color: 'text-[#c9921a]' },
  { label: 'Reports Sent (30d)', value: '124', sub: 'Daily ops + timesheets', color: 'text-blue-400' },
  { label: 'Knowledge Items', value: '38', sub: 'NEC · OSHA · Brand docs', color: 'text-purple-400' },
]

const recentActivity = [
  { time: '08:14', event: 'Daily Report emailed to Martinez crew', agent: 'Rex' },
  { time: '07:00', event: 'Weather pulled for zip 98828 (Malaga, WA)', agent: 'Rex' },
  { time: '06:55', event: 'Timesheet rollup compiled — 3 foremen', agent: 'GF Bot' },
  { time: 'Yesterday', event: 'NEC 2023 Article 210 indexed to knowledge base', agent: 'Rex' },
  { time: 'Yesterday', event: 'Lila monitored siteforge.space uptime — OK', agent: 'Lila' },
]

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-white text-xl font-semibold">Operations Overview</h2>
        <p className="text-slate-500 text-sm mt-1">Live status across all Foreman's Toolbox AI systems</p>
      </div>

      {/* Stat tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-[#1a2744] border border-white/10 rounded-xl p-5">
            <p className="text-slate-400 text-xs font-medium uppercase tracking-wide">{s.label}</p>
            <p className={`text-3xl font-bold mt-2 ${s.color}`}>{s.value}</p>
            <p className="text-slate-500 text-xs mt-1">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Activity feed */}
      <div className="bg-[#1a2744] border border-white/10 rounded-xl p-5">
        <h3 className="text-white font-semibold text-sm mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {recentActivity.map((item, i) => (
            <div key={i} className="flex items-start gap-4 text-sm">
              <span className="text-slate-500 w-16 shrink-0 text-xs pt-0.5">{item.time}</span>
              <span className="text-slate-300 flex-1">{item.event}</span>
              <span className="text-[#c9921a] text-xs shrink-0">{item.agent}</span>
            </div>
          ))}
        </div>
      </div>

      {/* System status */}
      <div className="bg-[#1a2744] border border-white/10 rounded-xl p-5">
        <h3 className="text-white font-semibold text-sm mb-4">System Status</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { name: 'foremanstoolbox.com', status: 'Online', ok: true },
            { name: 'siteforge.space', status: 'Online', ok: true },
            { name: 'Resend Email', status: 'Pending DNS', ok: false },
          ].map((sys) => (
            <div key={sys.name} className="flex items-center justify-between bg-[#0f1729] rounded-lg px-4 py-3">
              <span className="text-slate-300 text-sm">{sys.name}</span>
              <span className={`text-xs font-medium flex items-center gap-1.5 ${sys.ok ? 'text-emerald-400' : 'text-yellow-400'}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${sys.ok ? 'bg-emerald-400' : 'bg-yellow-400'}`}></span>
                {sys.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
