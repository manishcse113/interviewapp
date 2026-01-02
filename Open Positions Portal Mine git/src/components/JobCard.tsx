import { motion } from 'motion/react';
import { MapPin, Briefcase, Clock, CheckCircle, ExternalLink } from 'lucide-react';
import type { Job } from '../types';

interface JobCardProps {
  job: Job;
  onApplyClick: (job: Job) => void;
}

export function JobCard({ job, onApplyClick }: JobCardProps) {
  const formatSalary = (min: number, max: number) => {
    const formatNumber = (num: number) => {
      return num >= 1000 ? `${num / 1000}k` : num.toString();
    };
    return `$${formatNumber(min)} - $${formatNumber(max)}`;
  };

  const getTimeAgo = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) return 'Posted today';
    if (days === 1) return 'Posted 1 day ago';
    return `Posted ${days} days ago`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -1 }}
      className="group relative bg-white border border-gray-200/80 rounded-2xl p-8 hover:border-gray-300 hover:shadow-lg transition-all duration-300"
    >
      <div className="flex gap-8">
        {/* Company Logo */}
        <div className="flex-shrink-0">
          <div className="w-14 h-14 bg-gradient-to-br from-gray-100 to-gray-50 rounded-xl flex items-center justify-center border border-gray-200/50 shadow-sm">
            <span className="text-xl text-gray-700">{job.company.charAt(0)}</span>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Top Section */}
          <div className="flex items-start justify-between gap-6 mb-4">
            <div className="flex-1">
              <h3 className="text-gray-900 group-hover:text-[#0066FF] transition-colors mb-2">
                {job.title}
              </h3>
              <p className="text-gray-700">{job.company}</p>
            </div>

            {/* Right Status Area - Desktop */}
            <div className="hidden sm:flex flex-col items-end gap-2.5 flex-shrink-0">
              <p className="text-gray-500 text-sm">{getTimeAgo(job.postedDate)}</p>
              {job.slotsAvailable > 0 && (
                <div className="flex items-center gap-2 text-emerald-600 text-sm bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200/50">
                  <CheckCircle className="w-4 h-4" />
                  <span>{job.slotsAvailable} slots available</span>
                </div>
              )}
            </div>
          </div>

          {/* Metadata Row */}
          <div className="flex flex-wrap items-center gap-5 text-sm text-gray-600 mb-5">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-gray-400" />
              <span>{job.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-gray-400" />
              <span>{job.employmentType}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-700">{formatSalary(job.salaryRange.min, job.salaryRange.max)}</span>
            </div>
          </div>

          {/* Description Preview */}
          <p className="text-gray-600 mb-5 line-clamp-2 leading-relaxed">{job.description}</p>

          {/* Skill Chips */}
          <div className="flex flex-wrap gap-2 mb-6">
            {job.skills.slice(0, 6).map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 bg-gray-50 border border-gray-200/80 rounded-lg text-sm text-gray-700 hover:bg-gray-100 transition-colors"
              >
                {skill}
              </span>
            ))}
            {job.skills.length > 6 && (
              <span className="px-3 py-1.5 text-sm text-gray-500">
                +{job.skills.length - 6} more
              </span>
            )}
          </div>

          {/* AI Signal - Subtle */}
          {job.aiInterviewAvailable && (
            <div className="flex items-center gap-2.5 text-sm text-gray-500 mb-6 bg-gray-50/50 px-4 py-2.5 rounded-lg border border-gray-100">
              <Clock className="w-4 h-4 text-gray-400" />
              <span>AI interview available instantly · Average completion time: 25 min</span>
            </div>
          )}

          {/* Status Area - Mobile */}
          <div className="flex sm:hidden flex-col gap-3 mb-6 pb-6 border-b border-gray-200">
            <p className="text-gray-500 text-sm">{getTimeAgo(job.postedDate)}</p>
            {job.slotsAvailable > 0 && (
              <div className="flex items-center gap-2 text-emerald-600 text-sm bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200/50 w-fit">
                <CheckCircle className="w-4 h-4" />
                <span>{job.slotsAvailable} slots available</span>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button 
              onClick={() => onApplyClick(job)}
              className="flex-1 sm:flex-initial px-6 py-3 bg-[#0066FF] hover:bg-[#0052CC] text-white rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-[#0066FF]/20 active:scale-[0.98]"
            >
              Apply Now
            </button>
            <button className="flex-1 sm:flex-initial px-6 py-3 bg-white border border-gray-200 hover:bg-gray-50 hover:border-gray-300 text-gray-700 rounded-xl transition-all flex items-center justify-center gap-2.5 shadow-sm hover:shadow">
              <span>View on LinkedIn</span>
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}