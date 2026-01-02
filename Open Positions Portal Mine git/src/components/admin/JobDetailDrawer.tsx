import { X, Calendar, Users, Target, Clock, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import type { AdminJob } from '../../types/admin';

interface JobDetailDrawerProps {
  job: AdminJob | null;
  isOpen: boolean;
  onClose: () => void;
}

export function JobDetailDrawer({ job, isOpen, onClose }: JobDetailDrawerProps) {
  if (!job) return null;

  const getInterviewTypeColor = (type: string) => {
    switch (type) {
      case 'AI':
        return 'bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 border-purple-300';
      case 'Hybrid':
        return 'bg-gradient-to-r from-orange-100 to-amber-100 text-orange-700 border-orange-300';
      case 'Human':
        return 'bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-700 border-emerald-300';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-2xl bg-white shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-start justify-between p-6 border-b border-gray-200">
              <div>
                <h2 className="text-gray-900 mb-2">{job.jobTitle}</h2>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <span>{job.jobId}</span>
                  <span>•</span>
                  <span>{job.department}</span>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border border-blue-200 shadow-sm">
                  <div className="flex items-center gap-2 text-blue-700 mb-1">
                    <Users className="w-4 h-4" />
                    <p className="text-xs font-medium">Applicants</p>
                  </div>
                  <p className="text-2xl text-blue-900 font-bold">{job.applicantsCount}</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl border border-emerald-200 shadow-sm">
                  <div className="flex items-center gap-2 text-emerald-700 mb-1">
                    <Award className="w-4 h-4" />
                    <p className="text-xs font-medium">Shortlisted</p>
                  </div>
                  <p className="text-2xl text-emerald-900 font-bold">{job.shortlistedCount}</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-200 shadow-sm">
                  <div className="flex items-center gap-2 text-purple-700 mb-1">
                    <Target className="w-4 h-4" />
                    <p className="text-xs font-medium">Pass Rate</p>
                  </div>
                  <p className="text-2xl text-purple-900 font-bold">
                    {Math.round((job.shortlistedCount / job.applicantsCount) * 100)}%
                  </p>
                </div>
              </div>

              {/* Job Description */}
              <div className="space-y-3">
                <h3 className="text-gray-900">Job Description</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{job.description}</p>
              </div>

              {/* Interview Flow */}
              <div className="space-y-3">
                <h3 className="text-gray-900">Interview Flow</h3>
                <div className="space-y-3">
                  {job.interviewFlow.map((step, index) => (
                    <div
                      key={step.step}
                      className="flex items-start gap-4 p-4 bg-gradient-to-r from-blue-50/50 to-purple-50/50 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
                    >
                      <div className="w-8 h-8 bg-gradient-to-br from-[#2465E8] to-[#8B5CF6] text-white rounded-lg flex items-center justify-center flex-shrink-0 shadow-md">
                        <span className="text-sm font-semibold">{step.step}</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-900 font-medium mb-1">{step.title}</p>
                        <p className="text-xs text-gray-600">{step.type}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interview Rules */}
              <div className="space-y-3">
                <h3 className="text-gray-900">Interview Rules</h3>
                <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-700">Attempts Allowed</span>
                    <span className="text-gray-900">{job.interviewRules.attemptsAllowed}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-700">Time Limit</span>
                    <span className="text-gray-900">{job.interviewRules.timeLimit}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-700">Passing Score</span>
                    <span className="text-gray-900">{job.interviewRules.passingScore}%</span>
                  </div>
                </div>
              </div>

              {/* Metadata */}
              <div className="space-y-3">
                <h3 className="text-gray-900">Metadata</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Created Date</span>
                    <span className="text-gray-900">{new Date(job.createdDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Interview Type</span>
                    <span className={`px-2.5 py-1 rounded-md text-xs border ${getInterviewTypeColor(job.interviewType)}`}>
                      {job.interviewType}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-gray-200 space-y-3 bg-gradient-to-r from-gray-50 to-blue-50/30">
              <button className="w-full px-4 py-3 bg-gradient-to-r from-[#2465E8] to-[#1a4fc4] hover:from-[#1a4fc4] hover:to-[#2465E8] text-white rounded-xl transition-all text-sm font-medium shadow-lg hover:shadow-xl">
                View Candidate Interviews
              </button>
              <div className="grid grid-cols-2 gap-3">
                <button className="px-4 py-2.5 bg-white border border-purple-200 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 text-gray-700 hover:text-purple-700 rounded-lg transition-all text-sm font-medium shadow-sm">
                  Edit Job
                </button>
                <button className="px-4 py-2.5 bg-white border border-orange-200 hover:bg-gradient-to-r hover:from-orange-50 hover:to-amber-50 text-gray-700 hover:text-orange-700 rounded-lg transition-all text-sm font-medium shadow-sm">
                  Pause Hiring
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}