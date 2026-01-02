import { useState } from 'react';
import { X, Download, FileText, Calendar, Mail, Phone, MapPin, Briefcase, TrendingUp, Award, Video } from 'lucide-react';
import { InterviewAssessment, type AssessmentData } from './InterviewAssessment';
import type { Candidate } from '../../types/admin';

interface CandidateDetailDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  candidate: Candidate | null;
}

export function CandidateDetailDrawer({ isOpen, onClose, candidate }: CandidateDetailDrawerProps) {
  const [showAssessment, setShowAssessment] = useState(false);
  const [assessmentData, setAssessmentData] = useState<AssessmentData | null>(null);

  if (!isOpen || !candidate) return null;

  // Mock assessment data - in production this would come from backend
  const mockAssessment: AssessmentData = {
    candidateId: candidate.candidateId,
    candidateName: candidate.name,
    jobTitle: candidate.jobTitle,
    interviewDate: candidate.interviewDate || 'N/A',
    duration: '42:35',
    recordingUrl: 'https://example.com/recording.mp4',
    metrics: {
      communication: 'Ok',
      english: 'Low Average',
      attitude: 'Ok',
      aptitude: 'Low',
      technicalSkill: 'Java',
      technicalRating: 5,
    },
    summaryText: `The candidate demonstrated basic understanding of Java fundamentals and object-oriented programming concepts. Communication was adequate, though there were occasional pauses and hesitations. English proficiency is at a functional level but could benefit from improvement in technical vocabulary.

Showed enthusiasm for learning and a positive attitude throughout the interview. Problem-solving approach was logical but lacked depth in optimization and edge case handling. Has potential for growth with proper mentorship and training.

Technical knowledge appears to be at entry to mid-level, with room for significant improvement in advanced Java concepts, design patterns, and system design thinking.`,
    recommendation: 'Maybe',
  };

  const handleDownloadCV = () => {
    alert(`Downloading CV for ${candidate.name}...\n\nIn production, this would:\n- Fetch the CV from cloud storage\n- Generate a download link\n- Track download analytics`);
  };

  const handleViewAssessment = () => {
    setAssessmentData(mockAssessment);
    setShowAssessment(true);
  };

  const handleSaveAssessment = (updatedAssessment: AssessmentData) => {
    setAssessmentData(updatedAssessment);
    alert('Assessment updated successfully!');
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      'Applied': 'bg-blue-100 text-blue-700 border-blue-300',
      'Screening': 'bg-purple-100 text-purple-700 border-purple-300',
      'Interview': 'bg-amber-100 text-amber-700 border-amber-300',
      'Shortlisted': 'bg-emerald-100 text-emerald-700 border-emerald-300',
      'Rejected': 'bg-red-100 text-red-700 border-red-300',
      'Hired': 'bg-green-100 text-green-700 border-green-300',
    };
    return colors[status] || 'bg-gray-100 text-gray-700 border-gray-300';
  };

  const hasInterview = candidate.interviewDate && candidate.interviewScore !== undefined;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-[700px] bg-white shadow-2xl z-50 flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#2465E8] to-[#8B5CF6] px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <span className="text-xl font-bold text-white">
                {candidate.name.charAt(0).toUpperCase()}
              </span>
            </div>
            <div>
              <h2 className="text-xl text-white font-semibold">{candidate.name}</h2>
              <p className="text-sm text-white/80">{candidate.jobTitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Quick Actions */}
          <div className="flex gap-3">
            <button
              onClick={handleDownloadCV}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-[#2465E8] to-[#1a4fc4] text-white rounded-lg hover:shadow-lg transition-all font-medium"
            >
              <Download className="w-4 h-4" />
              Download CV
            </button>
            {hasInterview && (
              <button
                onClick={handleViewAssessment}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all font-medium"
              >
                <FileText className="w-4 h-4" />
                View Assessment
              </button>
            )}
          </div>

          {/* Status Badge */}
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-600">Current Status</span>
            <span className={`px-4 py-2 rounded-lg font-semibold border-2 ${getStatusColor(candidate.status)}`}>
              {candidate.status}
            </span>
          </div>

          {/* Candidate Information */}
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 space-y-4">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Candidate Information</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#2465E8] mt-0.5" />
                <div>
                  <p className="text-xs text-gray-600">Email</p>
                  <p className="text-sm font-medium text-gray-900">{candidate.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#2465E8] mt-0.5" />
                <div>
                  <p className="text-xs text-gray-600">Phone</p>
                  <p className="text-sm font-medium text-gray-900">{candidate.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#2465E8] mt-0.5" />
                <div>
                  <p className="text-xs text-gray-600">Location</p>
                  <p className="text-sm font-medium text-gray-900">{candidate.location}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Briefcase className="w-5 h-5 text-[#2465E8] mt-0.5" />
                <div>
                  <p className="text-xs text-gray-600">Experience</p>
                  <p className="text-sm font-medium text-gray-900">{candidate.experience}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-[#2465E8] mt-0.5" />
                <div>
                  <p className="text-xs text-gray-600">Applied Date</p>
                  <p className="text-sm font-medium text-gray-900">{new Date(candidate.appliedDate).toLocaleDateString()}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <TrendingUp className="w-5 h-5 text-[#2465E8] mt-0.5" />
                <div>
                  <p className="text-xs text-gray-600">Match Score</p>
                  <p className="text-sm font-medium text-gray-900">{candidate.matchScore}%</p>
                </div>
              </div>
            </div>
          </div>

          {/* Job Details */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Applied Position</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Job Title</span>
                <span className="text-sm font-semibold text-gray-900">{candidate.jobTitle}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Job ID</span>
                <span className="text-sm font-mono font-semibold text-blue-700">{candidate.jobId}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Department</span>
                <span className="text-sm font-semibold text-gray-900">{candidate.department}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Interview Type</span>
                <span className="px-3 py-1 bg-white border border-blue-300 rounded-lg text-sm font-semibold text-blue-700">
                  {candidate.interviewType}
                </span>
              </div>
            </div>
          </div>

          {/* Interview Status */}
          {hasInterview ? (
            <div className="bg-purple-50 border border-purple-200 rounded-xl p-5">
              <h3 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Video className="w-4 h-4 text-purple-600" />
                Interview Details
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Interview Date</span>
                  <span className="text-sm font-semibold text-gray-900">
                    {new Date(candidate.interviewDate!).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Interview Score</span>
                  <div className="flex items-center gap-2">
                    <div className="flex gap-0.5">
                      {Array.from({ length: 10 }).map((_, i) => (
                        <div
                          key={i}
                          className={`w-4 h-4 rounded-sm ${
                            i < (candidate.interviewScore! / 10)
                              ? 'bg-purple-500'
                              : 'bg-gray-200'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm font-bold text-purple-700">{candidate.interviewScore}/100</span>
                  </div>
                </div>
                <div className="pt-3 border-t border-purple-200">
                  <button
                    onClick={handleViewAssessment}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-white border-2 border-purple-300 text-purple-700 rounded-lg hover:bg-purple-50 transition-colors font-medium"
                  >
                    <Award className="w-4 h-4" />
                    View Detailed Assessment
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
              <h3 className="text-sm font-semibold text-amber-900 mb-2">Interview Pending</h3>
              <p className="text-sm text-amber-700">
                The candidate has not completed their interview yet. Interview assessment will be available after completion.
              </p>
            </div>
          )}

          {/* Resume Section */}
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-gray-900">Resume</h3>
              <button
                onClick={handleDownloadCV}
                className="text-sm text-[#2465E8] hover:text-[#1a4fc4] font-medium flex items-center gap-1"
              >
                <Download className="w-4 h-4" />
                Download
              </button>
            </div>
            <div className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg">
              <FileText className="w-10 h-10 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900">{candidate.resume}</p>
                <p className="text-xs text-gray-500">PDF Document</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 px-6 py-4 bg-gray-50">
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>Candidate ID: {candidate.candidateId}</span>
            <span>Last updated: Just now</span>
          </div>
        </div>
      </div>

      {/* Interview Assessment Drawer */}
      <InterviewAssessment
        isOpen={showAssessment}
        onClose={() => setShowAssessment(false)}
        assessment={assessmentData}
        onSaveAssessment={handleSaveAssessment}
      />
    </>
  );
}
