import { 
  Users, 
  UserCheck, 
  UserX, 
  Clock, 
  CheckCircle2, 
  TrendingUp,
  Calendar,
  Target,
  Award
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

export function AnalyticsView() {
  // Mock analytics data
  const candidateStats = {
    totalApplications: 248,
    interviewsCompleted: 165,
    interviewsPending: 83,
    shortlisted: 42,
    rejected: 98,
    underReview: 25,
  };

  const conversionRate = {
    applicationToInterview: Math.round((candidateStats.interviewsCompleted / candidateStats.totalApplications) * 100),
    interviewToShortlist: Math.round((candidateStats.shortlisted / candidateStats.interviewsCompleted) * 100),
    overallSuccess: Math.round((candidateStats.shortlisted / candidateStats.totalApplications) * 100),
  };

  // Data for charts
  const statusDistribution = [
    { name: 'Completed Interview', value: candidateStats.interviewsCompleted, color: '#10b981' },
    { name: 'Pending Interview', value: candidateStats.interviewsPending, color: '#f59e0b' },
    { name: 'Shortlisted', value: candidateStats.shortlisted, color: '#8b5cf6' },
    { name: 'Rejected', value: candidateStats.rejected, color: '#ef4444' },
    { name: 'Under Review', value: candidateStats.underReview, color: '#3b82f6' },
  ];

  const weeklyTrend = [
    { week: 'Week 1', applications: 45, interviews: 28, shortlisted: 8 },
    { week: 'Week 2', applications: 52, interviews: 35, shortlisted: 9 },
    { week: 'Week 3', applications: 48, interviews: 38, shortlisted: 11 },
    { week: 'Week 4', applications: 58, interviews: 42, shortlisted: 14 },
    { week: 'This Week', applications: 45, interviews: 22, shortlisted: 0 },
  ];

  const departmentStats = [
    { department: 'Engineering', applications: 98, shortlisted: 18 },
    { department: 'Product', applications: 52, shortlisted: 9 },
    { department: 'Design', applications: 38, shortlisted: 7 },
    { department: 'Marketing', applications: 35, shortlisted: 5 },
    { department: 'Sales', applications: 25, shortlisted: 3 },
  ];

  return (
    <div className="h-full overflow-auto p-6">
      <div className="max-w-full">
        {/* Page Header */}
        <div className="mb-4">
          <h1 className="text-gray-900 mb-1">Analytics Overview</h1>
          <p className="text-gray-600 text-sm">
            Track candidate progress, conversion rates, and recruitment performance
          </p>
        </div>

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-6 gap-3 mb-4">
          {/* Total Applications */}
          <div className="bg-gradient-to-br from-[#2465E8] to-[#1a4fc4] p-4 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-white/80">Total Applications</p>
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                <Users className="w-4 h-4 text-white" />
              </div>
            </div>
            <p className="text-2xl text-white font-bold">{candidateStats.totalApplications}</p>
            <p className="text-xs text-white/70 mt-1">All time</p>
          </div>

          {/* Interviews Completed */}
          <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-4 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-white/80">Interviews Done</p>
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4 text-white" />
              </div>
            </div>
            <p className="text-2xl text-white font-bold">{candidateStats.interviewsCompleted}</p>
            <p className="text-xs text-white/70 mt-1">{conversionRate.applicationToInterview}% conversion</p>
          </div>

          {/* Pending Interviews */}
          <div className="bg-gradient-to-br from-orange-500 to-amber-600 p-4 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-white/80">Pending Interview</p>
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                <Clock className="w-4 h-4 text-white" />
              </div>
            </div>
            <p className="text-2xl text-white font-bold">{candidateStats.interviewsPending}</p>
            <p className="text-xs text-white/70 mt-1">Awaiting interview</p>
          </div>

          {/* Shortlisted */}
          <div className="bg-gradient-to-br from-purple-500 to-pink-600 p-4 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-white/80">Shortlisted</p>
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                <UserCheck className="w-4 h-4 text-white" />
              </div>
            </div>
            <p className="text-2xl text-white font-bold">{candidateStats.shortlisted}</p>
            <p className="text-xs text-white/70 mt-1">{conversionRate.interviewToShortlist}% from interviews</p>
          </div>

          {/* Rejected */}
          <div className="bg-gradient-to-br from-red-500 to-rose-600 p-4 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-white/80">Rejected</p>
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                <UserX className="w-4 h-4 text-white" />
              </div>
            </div>
            <p className="text-2xl text-white font-bold">{candidateStats.rejected}</p>
            <p className="text-xs text-white/70 mt-1">Post-interview</p>
          </div>

          {/* Under Review */}
          <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-4 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-white/80">Under Review</p>
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                <Target className="w-4 h-4 text-white" />
              </div>
            </div>
            <p className="text-2xl text-white font-bold">{candidateStats.underReview}</p>
            <p className="text-xs text-white/70 mt-1">Being evaluated</p>
          </div>
        </div>

        {/* Conversion Funnel */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-[#2465E8]" />
              </div>
              <div>
                <h3 className="text-gray-900 text-sm">Application → Interview</h3>
                <p className="text-xs text-gray-600">Conversion Rate</p>
              </div>
            </div>
            <div className="flex items-end gap-2">
              <span className="text-2xl font-bold text-gray-900">{conversionRate.applicationToInterview}%</span>
              <span className="text-xs text-emerald-600 font-medium mb-0.5">↑ 5.2%</span>
            </div>
            <div className="mt-2 h-2 bg-gray-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-[#2465E8] to-[#8B5CF6]"
                style={{ width: `${conversionRate.applicationToInterview}%` }}
              />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg flex items-center justify-center">
                <Award className="w-4 h-4 text-purple-600" />
              </div>
              <div>
                <h3 className="text-gray-900 text-sm">Interview → Shortlist</h3>
                <p className="text-xs text-gray-600">Success Rate</p>
              </div>
            </div>
            <div className="flex items-end gap-2">
              <span className="text-2xl font-bold text-gray-900">{conversionRate.interviewToShortlist}%</span>
              <span className="text-xs text-emerald-600 font-medium mb-0.5">↑ 2.8%</span>
            </div>
            <div className="mt-2 h-2 bg-gray-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-purple-500 to-pink-600"
                style={{ width: `${conversionRate.interviewToShortlist}%` }}
              />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-lg flex items-center justify-center">
                <Target className="w-4 h-4 text-emerald-600" />
              </div>
              <div>
                <h3 className="text-gray-900 text-sm">Overall Success</h3>
                <p className="text-xs text-gray-600">Application → Shortlist</p>
              </div>
            </div>
            <div className="flex items-end gap-2">
              <span className="text-2xl font-bold text-gray-900">{conversionRate.overallSuccess}%</span>
              <span className="text-xs text-emerald-600 font-medium mb-0.5">↑ 1.5%</span>
            </div>
            <div className="mt-2 h-2 bg-gray-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-600"
                style={{ width: `${conversionRate.overallSuccess}%` }}
              />
            </div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-2 gap-4">
          {/* Candidate Status Distribution */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-4">
            <h3 className="text-gray-900 text-sm mb-3">Candidate Status Distribution</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={statusDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
                  outerRadius={70}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {statusDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {statusDistribution.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-xs text-gray-700">{item.name}: {item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Department Performance */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-4">
            <h3 className="text-gray-900 text-sm mb-3">Department Performance</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={departmentStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="department" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="applications" fill="#2465E8" name="Applications" radius={[6, 6, 0, 0]} />
                <Bar dataKey="shortlisted" fill="#8b5cf6" name="Shortlisted" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}