import { Briefcase, Clock, CheckCircle2, PlayCircle, Eye, Calendar, ArrowRight } from 'lucide-react';

interface Job {
  id: string;
  title: string;
  company: string;
  appliedDate: string;
  status: 'not_started' | 'in_progress' | 'completed' | 'reviewed';
  progress?: number;
  interviewDate?: string;
  result?: {
    score: number;
    status: 'pending' | 'shortlisted' | 'rejected';
  };
}

interface CandidateDashboardProps {
  onStartInterview: (jobId: string) => void;
}

export function CandidateDashboard({ onStartInterview }: CandidateDashboardProps) {
  const mockJobs: Job[] = [
    {
      id: '1',
      title: 'Senior Frontend Engineer',
      company: 'TechCorp Inc.',
      appliedDate: '2025-01-25',
      status: 'not_started',
      interviewDate: '2025-02-05',
    },
    {
      id: '2',
      title: 'Product Manager',
      company: 'InnovateCo',
      appliedDate: '2025-01-20',
      status: 'in_progress',
      progress: 45,
    },
    {
      id: '3',
      title: 'Data Scientist',
      company: 'DataDrive AI',
      appliedDate: '2025-01-18',
      status: 'completed',
      result: {
        score: 88,
        status: 'shortlisted',
      },
    },
  ];

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'not_started':
        return {
          label: 'Not Started',
          color: 'from-gray-100 to-gray-200 text-gray-700 border-gray-300',
          icon: Clock,
        };
      case 'in_progress':
        return {
          label: 'In Progress',
          color: 'from-orange-100 to-amber-100 text-orange-700 border-orange-300',
          icon: PlayCircle,
        };
      case 'completed':
        return {
          label: 'Completed',
          color: 'from-emerald-100 to-teal-100 text-emerald-700 border-emerald-300',
          icon: CheckCircle2,
        };
      case 'reviewed':
        return {
          label: 'Reviewed',
          color: 'from-blue-100 to-cyan-100 text-blue-700 border-blue-300',
          icon: Eye,
        };
      default:
        return {
          label: 'Unknown',
          color: 'from-gray-100 to-gray-200 text-gray-700 border-gray-300',
          icon: Clock,
        };
    }
  };

  const getActionButton = (job: Job) => {
    switch (job.status) {
      case 'not_started':
        return (
          <button
            onClick={() => onStartInterview(job.id)}
            className="px-4 py-2.5 bg-gradient-to-r from-[#2465E8] to-[#8B5CF6] hover:from-[#1a4fc4] hover:to-[#7C3AED] text-white rounded-lg transition-all flex items-center gap-2 shadow-lg hover:shadow-xl"
          >
            <PlayCircle className="w-4 h-4" />
            Start Interview
          </button>
        );
      case 'in_progress':
        return (
          <button
            onClick={() => onStartInterview(job.id)}
            className="px-4 py-2.5 bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white rounded-lg transition-all flex items-center gap-2 shadow-lg hover:shadow-xl"
          >
            <PlayCircle className="w-4 h-4" />
            Resume Interview
          </button>
        );
      case 'completed':
        return (
          <button className="px-4 py-2.5 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-lg transition-all flex items-center gap-2">
            <Eye className="w-4 h-4" />
            View Result
          </button>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#2465E8] to-[#8B5CF6] rounded-xl flex items-center justify-center shadow-lg">
              <Briefcase className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-gray-900 font-semibold">Welcome back, Sarah!</h2>
              <p className="text-sm text-gray-600">Ready to continue your journey?</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#2465E8] to-[#8B5CF6] rounded-full flex items-center justify-center shadow-lg">
              <span className="text-sm text-white font-semibold">SC</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-[#2465E8] to-[#8B5CF6] rounded-2xl p-8 mb-8 shadow-xl">
          <h1 className="text-white mb-2">Your Interview Dashboard</h1>
          <p className="text-white/90 mb-4">
            Track your applications and complete your AI-powered interviews at your own pace.
          </p>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-white/20 rounded-lg backdrop-blur-sm">
              <Briefcase className="w-4 h-4 text-white" />
              <span className="text-sm text-white font-medium">{mockJobs.length} Applications</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/20 rounded-lg backdrop-blur-sm">
              <CheckCircle2 className="w-4 h-4 text-white" />
              <span className="text-sm text-white font-medium">
                {mockJobs.filter((j) => j.status === 'completed').length} Completed
              </span>
            </div>
          </div>
        </div>

        {/* Jobs Grid */}
        <div className="space-y-4">
          <h2 className="text-gray-900">Your Applications</h2>
          
          {mockJobs.map((job) => {
            const statusConfig = getStatusConfig(job.status);
            const StatusIcon = statusConfig.icon;

            return (
              <div
                key={job.id}
                className="bg-white rounded-xl border border-gray-200 p-6 shadow-lg hover:shadow-xl transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-gray-900">{job.title}</h3>
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs border font-medium shadow-sm bg-gradient-to-r ${statusConfig.color}`}
                      >
                        <StatusIcon className="w-3 h-3" />
                        {statusConfig.label}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-1">{job.company}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        Applied: {new Date(job.appliedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </div>
                      {job.interviewDate && (
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          Scheduled: {new Date(job.interviewDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </div>
                      )}
                    </div>
                  </div>
                  {getActionButton(job)}
                </div>

                {/* Progress Bar for In Progress */}
                {job.status === 'in_progress' && job.progress && (
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-gray-600">Interview Progress</span>
                      <span className="text-gray-900 font-semibold">{job.progress}%</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-orange-500 to-amber-600 rounded-full transition-all"
                        style={{ width: `${job.progress}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Result for Completed */}
                {job.status === 'completed' && job.result && (
                  <div className="mt-4 p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg border border-emerald-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Your Score</p>
                        <p className="text-2xl text-emerald-700 font-bold">{job.result.score}%</p>
                      </div>
                      {job.result.status === 'shortlisted' && (
                        <div className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-lg shadow-lg">
                          <p className="text-xs font-medium">🎉 Shortlisted!</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Help Section */}
        <div className="mt-8 bg-white rounded-xl border border-gray-200 p-6 shadow-lg">
          <h3 className="text-gray-900 mb-4">Need Help?</h3>
          <div className="grid grid-cols-2 gap-4">
            <button className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-gray-200 hover:shadow-md transition-all text-left">
              <p className="text-sm text-gray-900 font-medium mb-1">Interview Tips</p>
              <p className="text-xs text-gray-600">Learn how to ace your AI interview</p>
            </button>
            <button className="p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg border border-gray-200 hover:shadow-md transition-all text-left">
              <p className="text-sm text-gray-900 font-medium mb-1">Technical Support</p>
              <p className="text-xs text-gray-600">Having issues? We're here to help</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
