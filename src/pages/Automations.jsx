import React from 'react'

const automations = [
  { name: 'Daily Report Email', schedule: 'Every weekday at 6:00 AM', status: 'Active', type: 'Scheduled' },
  { name: 'Timesheet Rollup', schedule: 'Every Friday at 4:00 PM', status: 'Active', type: 'Scheduled' },
  { name: 'Weather Fetch (98828)', schedule: 'Every weekday at 5:45 AM', status: 'Active', type: 'Scheduled' },
  { name: 'New TimeEntry Notification', schedule: 'On record create', status: 'Active', type: 'Entity Trigger' },
  { name: 'Lila Uptime Check', schedule: 'Every 30 minutes', status: 'Active', type: 'Scheduled' },
  { name: 'GF Rollup Consolidation', schedule: 'TBD — In Development', status: 'Paused', type: 'Scheduled' },
  { name: 'Code Assistant NEC Refresh', schedule: 'Monthly — 1st of month', status: 'Active', type: 'Scheduled' },
]

export default function Automations() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-white text-xl font-semibold">Automations</h2>
        <p className="text-slate-500 text-sm mt-1">Scheduled and trigger-based automation jobs</p>
      </div>

      <div className="bg-[#1a2744] border border-white/10 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 text-slate-500 text-xs uppercase tracking-wide">
              <th className="text-left px-5 py-3">Name</th>
              <th className="text-left px-5 py-3">Type</th>
              <th className="text-left px-5 py-3">Schedule / Trigger</th>
              <th className="text-left px-5 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {automations.map((a, i) => (
              <tr key={i} className="border-b border-white/5 hover:bg-white/3 transition-colors">
                <td className="px-5 py-3 text-slate-200 font-medium">{a.name}</td>
                <td className="px-5 py-3 text-slate-500">{a.type}</td>
                <td className="px-5 py-3 text-slate-400">{a.schedule}</td>
                <td className="px-5 py-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    a.status === 'Active'
                      ? 'bg-emerald-400/10 text-emerald-400 border border-emerald-400/20'
                      : 'bg-yellow-400/10 text-yellow-400 border border-yellow-400/20'
                  }`}>
                    {a.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
