import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Globe2,
  Users,
  Building2,
  MapPin,
  Search,
  MoreVertical,
  ArrowUpRight,
  ShieldAlert,
  Sparkles,
  Filter,
  UserCheck,
  Clock
} from 'lucide-react';

const GlobalTeam: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const stats = [
    { label: 'Active Headcount', value: '1,243', change: '+12 this month', icon: <Users size={20} className="text-blue-600" />, bg: 'bg-blue-50' },
    { label: 'Active Countries', value: '14', change: 'New: Vietnam', icon: <Globe2 size={20} className="text-indigo-600" />, bg: 'bg-indigo-50' },
    { label: 'Entities Managed', value: '8', change: 'Fully compliant', icon: <Building2 size={20} className="text-emerald-600" />, bg: 'bg-emerald-50' },
  ];

  const teamMembers = [
    {
      id: 1,
      name: 'Alex Morgan',
      role: 'Senior Software Engineer',
      location: 'Singapore',
      type: 'EoR',
      status: 'Active',
      startDate: 'Mar 2024',
      avatar: 'A'
    },
    {
      id: 2,
      name: 'Sarah Jenkins',
      role: 'Marketing Director',
      location: 'United Kingdom',
      type: 'Global Payroll',
      status: 'Active',
      startDate: 'Jan 2022',
      avatar: 'S'
    },
    {
      id: 3,
      name: 'Yuki Tanaka',
      role: 'Operations Manager',
      location: 'Japan',
      type: 'EoR',
      status: 'Onboarding',
      startDate: 'Apr 2026',
      avatar: 'Y'
    },
    {
      id: 4,
      name: 'Elena Rodriguez',
      role: 'Sales Executive',
      location: 'Spain',
      type: 'Independent Contractor',
      status: 'Active',
      startDate: 'Nov 2023',
      avatar: 'E'
    }
  ];

  return (
    <div className="h-full flex flex-col bg-slate-50 overflow-y-auto w-full relative">
      {/* Background Graphic */}
      <div className="absolute top-0 right-0 w-full h-80 bg-gradient-to-b from-blue-50/80 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full px-8 py-10 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-display font-bold text-slate-900 mb-2 flex items-center gap-3">
              Global Team & Assets
            </h1>
            <p className="text-slate-500">
              Manage your global workforce. AI continuously monitors compliance across all jurisdictions.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="bg-white border border-slate-200 text-slate-700 font-bold py-2.5 px-4 rounded-xl shadow-sm hover:shadow-md transition-all flex items-center gap-2">
              <Globe2 size={18} /> View Global Map
            </button>
            <button className="bg-primary-600 text-white font-bold py-2.5 px-4 rounded-xl shadow-md shadow-primary-600/20 hover:bg-primary-700 transition-all flex items-center gap-2">
              <Sparkles size={18} /> Hire Talent
            </button>
          </div>
        </div>

        {/* Top Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              key={stat.label}
              className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-2xl ${stat.bg} flex items-center justify-center`}>
                  {stat.icon}
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">{stat.label}</p>
                  <p className="text-3xl font-display font-bold text-slate-900">{stat.value}</p>
                </div>
              </div>
              <p className="text-sm font-medium text-slate-600 flex items-center gap-1.5">
                <ArrowUpRight size={14} className="text-emerald-500" /> {stat.change}
              </p>
            </motion.div>
          ))}
        </div>

        {/* AI Insight Banner */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
          className="bg-white border border-indigo-100 rounded-2xl p-5 mb-8 flex items-start gap-4 shadow-[0_4px_20px_-4px_rgba(99,102,241,0.1)] relative"
        >
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-indigo-500 rounded-l-2xl" />
          <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 border border-indigo-100">
            <ShieldAlert size={20} />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-bold text-indigo-900 mb-1 flex items-center gap-2">
              AI Compliance Alert: United Kingdom
              <span className="bg-indigo-100 text-indigo-700 text-[10px] px-2 py-0.5 rounded-full uppercase tracking-widest">Update Needed</span>
            </h3>
            <p className="text-sm text-indigo-800/80 mb-3">
              A recent change in HMRC tax coding for 2026 affects <b>Sarah Jenkins</b>. ButterAI has automatically recalculated the payload, but requires your approval to sync with your HRIS.
            </p>
            <button className="text-xs font-bold bg-indigo-600 text-white px-4 py-1.5 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm">
              Review & Sync
            </button>
          </div>
        </motion.div>

        {/* Team List Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <h2 className="text-xl font-bold text-slate-900">Directory</h2>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search by name, country, role..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 w-64 shadow-sm"
              />
            </div>
            <button className="p-2 border border-slate-200 bg-white text-slate-600 rounded-xl hover:bg-slate-50 disabled:opacity-50">
              <Filter size={18} />
            </button>
          </div>
        </div>

        {/* Team List Table */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Employee</th>
                <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Entity & Location</th>
                <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Service Model</th>
                <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="py-4 px-6 text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {teamMembers.map(member => (
                <tr key={member.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-100 to-primary-200 text-primary-700 font-bold flex items-center justify-center border border-primary-200">
                        {member.avatar}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{member.name}</p>
                        <p className="text-xs text-slate-500 font-medium mt-0.5">{member.role}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <p className="text-sm font-semibold text-slate-700 mb-0.5 flex items-center gap-1.5"><MapPin size={14} className="text-slate-400" /> {member.location}</p>
                    <p className="text-xs text-slate-500">Started {member.startDate}</p>
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">
                      {member.type}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full border ${member.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200'
                      }`}>
                      {member.status === 'Active' ? <UserCheck size={12} /> : <Clock size={12} />}
                      {member.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all opacity-0 group-hover:opacity-100 mr-2" title="Ask AI about this employee">
                      <Sparkles size={16} />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all">
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="p-4 border-t border-slate-100 bg-slate-50 text-center">
            <button className="text-sm font-bold text-slate-500 hover:text-slate-900 transition-colors">
              View All 1,243 Employees
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default GlobalTeam;
