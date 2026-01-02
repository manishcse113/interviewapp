import { Briefcase, Users, UserCheck, TrendingUp, Calendar, Clock } from 'lucide-react';
import { mockAdminJobs, mockCandidates } from '../../data/mockAdminData';
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

export function DashboardOverview() {
  // Calculate stats
  const totalJobs = mockAdminJobs.length;
  const totalApplicants = mockAdminJobs.reduce((sum, job) => sum + job.applicantsCount, 0);
  const totalShortlisted = mockAdminJobs.reduce((sum, job) => sum + job.shortlistedCount, 0);
  const passRate = Math.round((totalShortlisted / totalApplicants) * 100);

  // Mock data for charts
  const applicantsOverTime = [
    { month: 'Jan', applicants: 145 },
    { month: 'Feb', applicants: 189 },
    { month: 'Mar', applicants: 234 },
    { month: 'Apr', applicants: 198 },
    { month: 'May', applicants: 267 },
    { month: 'Jun', applicants: 312 },
  ];

  const interviewStatusData = [
    { name: 'Not Started', value: mockAdminJobs.filter((j) => j.interviewStatus === 'Not Started').length, color: '#6B7280' },
    { name: 'In Progress', value: mockAdminJobs.filter((j) => j.interviewStatus === 'In Progress').length, color: '#2465E8' },
    { name: 'Completed', value: mockAdminJobs.filter((j) => j.interviewStatus === 'Completed').length, color: '#10B981' },
  ];

  const departmentData = [
    { department: 'Engineering', jobs: mockAdminJobs.filter((j) => j.department === 'Engineering').length },
    { department: 'Product', jobs: mockAdminJobs.filter((j) => j.department === 'Product').length },
    { department: 'Data', jobs: mockAdminJobs.filter((j) => j.department === 'Data').length },
    { department: 'Design', jobs: mockAdminJobs.filter((j) => j.department === 'Design').length },
    { department: 'Marketing', jobs: mockAdminJobs.filter((j) => j.department === 'Marketing').length },
  ];

  const recentActivity = [
    { id: 1, text: 'New application for Senior Frontend Engineer', time: '5 min ago', type: 'application' },
    { id: 2, text: 'Interview completed for Data Scientist position', time: '23 min ago', type: 'interview' },
    { id: 3, text: 'Candidate shortlisted for Product Manager role', time: '1 hour ago', type: 'shortlist' },
    { id: 4, text: 'New job posted: DevOps Engineer', time: '2 hours ago', type: 'job' },
  ];

  return (
    <div className="max-w-full">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-gray-900 mb-2">Dashboard Overview</h1>
        <p className="text-gray-600">Monitor your hiring pipeline and interview performance</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-br from-[#2465E8] to-[#1a4fc4] p-5 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm text-white/80">Total Jobs</p>
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-white" />
            </div>
          </div>
          <p className="text-3xl text-white font-bold">{totalJobs}</p>
          <p className="text-xs text-white/60 mt-2">+2 this month</p>
        </div>

        <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-5 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm text-white/80">Applicants</p>
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-white" />
            </div>
          </div>
          <p className="text-3xl text-white font-bold">{totalApplicants}</p>
          <p className="text-xs text-white/60 mt-2">+18% from last month</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-pink-600 p-5 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm text-white/80">Shortlisted</p>
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <UserCheck className="w-5 h-5 text-white" />
            </div>
          </div>
          <p className="text-3xl text-white font-bold">{totalShortlisted}</p>
          <p className="text-xs text-white/60 mt-2">13% of total applicants</p>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-amber-600 p-5 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm text-white/80">Pass Rate</p>
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
          </div>
          <p className="text-3xl text-white font-bold">{passRate}%</p>
          <p className="text-xs text-white/60 mt-2">+3% improvement</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        {/* Applicants Over Time */}
        <div className="col-span-2 bg-white rounded-xl border border-gray-200 p-6 shadow-lg">
          <h3 className="text-gray-900 mb-4">Applicants Over Time</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={applicantsOverTime}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="month" stroke="#6B7280" fontSize={12} />
              <YAxis stroke="#6B7280" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px',
                }}
              />
              <Line
                type="monotone"
                dataKey="applicants"
                stroke="#2465E8"
                strokeWidth={3}
                dot={{ fill: '#2465E8', r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Interview Status Distribution */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-lg">
          <h3 className="text-gray-900 mb-4">Interview Status</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={interviewStatusData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={5}
                dataKey="value"
              >
                {interviewStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {interviewStatusData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-gray-700">{item.name}</span>
                </div>
                <span className="text-gray-900 font-semibold">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Department Distribution & Recent Activity */}
      <div className="grid grid-cols-2 gap-6">
        {/* Department Distribution */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-lg">
          <h3 className="text-gray-900 mb-4">Jobs by Department</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={departmentData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="department" stroke="#6B7280" fontSize={12} />
              <YAxis stroke="#6B7280" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="jobs" fill="#2465E8" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-lg">
          <h3 className="text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3 p-3 bg-gradient-to-r from-blue-50/50 to-purple-50/50 rounded-lg border border-gray-200">
                <div className="w-8 h-8 bg-gradient-to-br from-[#2465E8] to-[#8B5CF6] rounded-lg flex items-center justify-center flex-shrink-0">
                  {activity.type === 'application' && <Users className="w-4 h-4 text-white" />}
                  {activity.type === 'interview' && <Calendar className="w-4 h-4 text-white" />}
                  {activity.type === 'shortlist' && <UserCheck className="w-4 h-4 text-white" />}
                  {activity.type === 'job' && <Briefcase className="w-4 h-4 text-white" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900">{activity.text}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Clock className="w-3 h-3 text-gray-500" />
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
