import React from 'react'

const agents = [
  {
    name: 'Rex',
    role: 'Primary AI Assistant',
    description: 'Core operations agent. Handles daily reports, scheduling, DNS, deployments, and all primary user requests.',
    status: 'Active',
    capabilities: ['Daily Reports', 'Email Automation', 'DNS Management', 'Code Assistance', 'Weather Integration'],
    color: 'text-[#c9921a]',
    border: 'border-[#c9921a]/30',
  },
  {
    name: 'Lila',
    role: 'Support & Monitoring Agent',
    description: 'Handles uptime monitoring, support queue responses, and background system checks.',
    status: 'Active',
    capabilities: ['Uptime Monitoring', 'Support Responses', 'Alert Notifications'],
    color: 'text-blue-400',
    border: 'border-blue-400/30',
  },
  {
    name: 'GF Bot',
    role: 'General Foreman Rollup Agent',
    description: 'Consolidates timesheet and daily report data from multiple foremen into a single master GF report.',
    status: 'In Development',
    capabilities: ['Timesheet Rollup', 'Multi-crew Consolidation', 'GF Report Generation'],
    color: 'text-purple-400',
    border: 'border-purple-400/30',
  },
]

export default function Agents() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-white text-xl font-semibold">AI Agents</h2>
        <p className="text-slate-500 text-sm mt-1">All active and planned agents in the Foreman's Toolbox ecosystem</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {agents.map((agent) => (
          <div key={agent.name} className={`bg-[#1a2744] border ${agent.border} rounded-xl p-5 flex flex-col gap-3`}>
            <div className="flex items-start justify-between">
              <div>
                <h3 className={`font-bold text-lg ${agent.color}`}>{agent.name}</h3>
                <p className="text-slate-400 text-xs">{agent.role}</p>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full border ${
                agent.status === 'Active'
                  ? 'text-emerald-400 border-emerald-400/30 bg-emerald-400/10'
                  : 'text-yellow-400 border-yellow-400/30 bg-yellow-400/10'
              }`}>
                {agent.status}
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">{agent.description}</p>
            <div className="flex flex-wrap gap-1.5 mt-auto">
              {agent.capabilities.map((cap) => (
                <span key={cap} className="text-xs bg-white/5 border border-white/10 rounded px-2 py-0.5 text-slate-400">
                  {cap}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
