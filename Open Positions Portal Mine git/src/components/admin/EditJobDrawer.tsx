import { useState, useEffect } from 'react';
import { X, Briefcase, Building2, Users, Clock, Target, ListChecks } from 'lucide-react';
import type { AdminJob, InterviewType } from '../../types/admin';

interface EditJobDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onUpdateJob: (updatedJob: AdminJob) => void;
  job: AdminJob | null;
}

export function EditJobDrawer({ isOpen, onClose, onUpdateJob, job }: EditJobDrawerProps) {
  const [formData, setFormData] = useState({
    jobTitle: '',
    department: '',
    interviewType: 'AI' as InterviewType,
    description: '',
    attemptsAllowed: 3,
    timeLimit: '60',
    passingScore: 70,
  });

  // Pre-fill form when job changes
  useEffect(() => {
    if (job) {
      setFormData({
        jobTitle: job.jobTitle,
        department: job.department,
        interviewType: job.interviewType,
        description: job.description,
        attemptsAllowed: job.interviewRules.attemptsAllowed,
        timeLimit: job.interviewRules.timeLimit.replace(' minutes', ''),
        passingScore: job.interviewRules.passingScore,
      });
    }
  }, [job]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!job) return;

    // Create updated job object
    const updatedJob: AdminJob = {
      ...job,
      jobTitle: formData.jobTitle,
      department: formData.department,
      interviewType: formData.interviewType,
      description: formData.description,
      interviewRules: {
        attemptsAllowed: formData.attemptsAllowed,
        timeLimit: `${formData.timeLimit} minutes`,
        passingScore: formData.passingScore,
      },
    };

    // Update the job
    onUpdateJob(updatedJob);

    // Close drawer
    onClose();
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  if (!isOpen || !job) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-[600px] bg-white shadow-2xl z-50 flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl text-white font-semibold">Edit Job</h2>
              <p className="text-sm text-white/80">Update job details and configuration</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Job ID Badge */}
        <div className="px-6 py-3 bg-gradient-to-r from-purple-50 to-pink-50 border-b border-purple-100">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Job ID:</span>
            <span className="px-2.5 py-1 bg-white border border-purple-200 rounded-lg text-sm font-semibold text-purple-700">
              {job.jobId}
            </span>
            <span className="text-sm text-gray-500">• Created: {new Date(job.createdDate).toLocaleDateString()}</span>
          </div>
        </div>

        {/* Form Content */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto">
          <div className="p-6 space-y-6">
            {/* Job Title */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                <Briefcase className="w-4 h-4 text-purple-600" />
                Job Title *
              </label>
              <input
                type="text"
                required
                value={formData.jobTitle}
                onChange={(e) => handleInputChange('jobTitle', e.target.value)}
                placeholder="e.g., Senior Frontend Developer"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600/30 focus:border-purple-600"
              />
            </div>

            {/* Department */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                <Building2 className="w-4 h-4 text-purple-600" />
                Department *
              </label>
              <select
                required
                value={formData.department}
                onChange={(e) => handleInputChange('department', e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600/30 focus:border-purple-600"
              >
                <option value="">Select Department</option>
                <option value="Engineering">Engineering</option>
                <option value="Marketing">Marketing</option>
                <option value="Sales">Sales</option>
                <option value="Design">Design</option>
                <option value="Product">Product</option>
                <option value="HR">HR</option>
                <option value="Finance">Finance</option>
                <option value="Operations">Operations</option>
              </select>
            </div>

            {/* Interview Type */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                <Users className="w-4 h-4 text-purple-600" />
                Interview Type *
              </label>
              <div className="grid grid-cols-3 gap-3">
                {(['AI', 'Hybrid', 'Human'] as InterviewType[]).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => handleInputChange('interviewType', type)}
                    className={`px-4 py-3 rounded-lg border-2 font-medium transition-all ${
                      formData.interviewType === type
                        ? 'border-purple-600 bg-purple-50 text-purple-700'
                        : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Job Description */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                <ListChecks className="w-4 h-4 text-purple-600" />
                Job Description *
              </label>
              <textarea
                required
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="Enter a detailed job description, responsibilities, and requirements..."
                rows={6}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600/30 focus:border-purple-600 resize-none"
              />
            </div>

            {/* Interview Rules Section */}
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Target className="w-4 h-4 text-purple-600" />
                Interview Configuration
              </h3>

              <div className="space-y-4">
                {/* Attempts Allowed */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Attempts Allowed
                  </label>
                  <select
                    value={formData.attemptsAllowed}
                    onChange={(e) => handleInputChange('attemptsAllowed', Number(e.target.value))}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600/30 focus:border-purple-600"
                  >
                    <option value={1}>1 Attempt</option>
                    <option value={2}>2 Attempts</option>
                    <option value={3}>3 Attempts</option>
                    <option value={5}>5 Attempts</option>
                  </select>
                </div>

                {/* Time Limit */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                    <Clock className="w-4 h-4 text-purple-600" />
                    Time Limit (minutes)
                  </label>
                  <input
                    type="number"
                    min="15"
                    max="180"
                    value={formData.timeLimit}
                    onChange={(e) => handleInputChange('timeLimit', e.target.value)}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600/30 focus:border-purple-600"
                  />
                </div>

                {/* Passing Score */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Passing Score (%)
                  </label>
                  <div className="flex items-center gap-4">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      step="5"
                      value={formData.passingScore}
                      onChange={(e) => handleInputChange('passingScore', Number(e.target.value))}
                      className="flex-1"
                    />
                    <span className="text-lg font-semibold text-purple-600 w-12 text-right">
                      {formData.passingScore}%
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Current Stats (Read-only) */}
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Current Statistics</h3>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <p className="text-xs text-blue-600 mb-1">Applicants</p>
                  <p className="text-2xl font-bold text-blue-700">{job.applicantsCount}</p>
                </div>
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                  <p className="text-xs text-purple-600 mb-1">Shortlisted</p>
                  <p className="text-2xl font-bold text-purple-700">{job.shortlistedCount}</p>
                </div>
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                  <p className="text-xs text-gray-600 mb-1">Status</p>
                  <p className="text-sm font-semibold text-gray-900">{job.interviewStatus}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="border-t border-gray-200 px-6 py-4 bg-gray-50">
            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg font-medium shadow-lg hover:shadow-xl transition-all"
              >
                Save Changes
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}
