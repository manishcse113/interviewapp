import { useState } from 'react';
import { X, Download, Edit3, Save, Video, FileText, TrendingUp, TrendingDown, Minus } from 'lucide-react';

export interface AssessmentData {
  candidateId: string;
  candidateName: string;
  jobTitle: string;
  interviewDate: string;
  duration: string;
  recordingUrl: string;
  metrics: {
    communication: 'Excellent' | 'Good' | 'Ok' | 'Below Average' | 'Low';
    english: 'Excellent' | 'Good' | 'Average' | 'Low Average' | 'Low';
    attitude: 'Excellent' | 'Good' | 'Ok' | 'Below Average' | 'Low';
    aptitude: 'High' | 'Average' | 'Ok' | 'Low' | 'Very Low';
    technicalSkill: string; // e.g., "Java"
    technicalRating: number; // out of 10
  };
  summaryText: string;
  recommendation: 'Highly Recommended' | 'Recommended' | 'Maybe' | 'Not Recommended' | 'Rejected';
}

interface InterviewAssessmentProps {
  isOpen: boolean;
  onClose: () => void;
  assessment: AssessmentData | null;
  onSaveAssessment: (assessment: AssessmentData) => void;
}

export function InterviewAssessment({ isOpen, onClose, assessment, onSaveAssessment }: InterviewAssessmentProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedAssessment, setEditedAssessment] = useState<AssessmentData | null>(null);

  if (!isOpen || !assessment) return null;

  const currentData = isEditing && editedAssessment ? editedAssessment : assessment;

  const handleEdit = () => {
    setEditedAssessment({ ...assessment });
    setIsEditing(true);
  };

  const handleSave = () => {
    if (editedAssessment) {
      onSaveAssessment(editedAssessment);
      setIsEditing(false);
      setEditedAssessment(null);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditedAssessment(null);
  };

  const handleDownloadRecording = () => {
    alert('Downloading interview recording...\n\nIn production, this would:\n- Generate download link from cloud storage\n- Stream the video file\n- Track download analytics');
  };

  const updateMetric = (field: string, value: any) => {
    if (editedAssessment) {
      setEditedAssessment({
        ...editedAssessment,
        metrics: {
          ...editedAssessment.metrics,
          [field]: value,
        },
      });
    }
  };

  const updateField = (field: string, value: any) => {
    if (editedAssessment) {
      setEditedAssessment({
        ...editedAssessment,
        [field]: value,
      });
    }
  };

  const getMetricColor = (value: string) => {
    const positive = ['Excellent', 'Good', 'High'];
    const negative = ['Low', 'Very Low', 'Below Average'];
    
    if (positive.some(p => value.includes(p))) return 'text-emerald-700 bg-emerald-50 border-emerald-200';
    if (negative.some(n => value.includes(n))) return 'text-red-700 bg-red-50 border-red-200';
    return 'text-amber-700 bg-amber-50 border-amber-200';
  };

  const getRecommendationColor = (rec: string) => {
    if (rec.includes('Highly')) return 'bg-emerald-100 text-emerald-800 border-emerald-300';
    if (rec === 'Recommended') return 'bg-blue-100 text-blue-800 border-blue-300';
    if (rec === 'Maybe') return 'bg-amber-100 text-amber-800 border-amber-300';
    return 'bg-red-100 text-red-800 border-red-300';
  };

  const getRecommendationIcon = (rec: string) => {
    if (rec.includes('Highly') || rec === 'Recommended') return <TrendingUp className="w-5 h-5" />;
    if (rec === 'Maybe') return <Minus className="w-5 h-5" />;
    return <TrendingDown className="w-5 h-5" />;
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-[800px] bg-white shadow-2xl z-50 flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl text-white font-semibold">Interview Assessment</h2>
              <p className="text-sm text-white/80">{currentData.candidateName} • {currentData.jobTitle}</p>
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
          {/* Interview Info */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-purple-200 rounded-xl p-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-600 mb-1">Candidate ID</p>
                <p className="text-sm font-semibold text-gray-900">{currentData.candidateId}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">Interview Date</p>
                <p className="text-sm font-semibold text-gray-900">{currentData.interviewDate}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">Duration</p>
                <p className="text-sm font-semibold text-gray-900">{currentData.duration}</p>
              </div>
              <div>
                <button
                  onClick={handleDownloadRecording}
                  className="flex items-center gap-2 px-4 py-2 bg-white border border-indigo-300 text-indigo-700 rounded-lg hover:bg-indigo-50 transition-colors text-sm font-medium"
                >
                  <Video className="w-4 h-4" />
                  Download Recording
                </button>
              </div>
            </div>
          </div>

          {/* Assessment Metrics */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Performance Metrics</h3>
            <div className="space-y-3">
              {/* Communication */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                <span className="text-sm font-medium text-gray-700">Communication</span>
                {isEditing ? (
                  <select
                    value={currentData.metrics.communication}
                    onChange={(e) => updateMetric('communication', e.target.value)}
                    className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="Excellent">Excellent</option>
                    <option value="Good">Good</option>
                    <option value="Ok">Ok</option>
                    <option value="Below Average">Below Average</option>
                    <option value="Low">Low</option>
                  </select>
                ) : (
                  <span className={`px-3 py-1 rounded-lg text-sm font-medium border ${getMetricColor(currentData.metrics.communication)}`}>
                    {currentData.metrics.communication}
                  </span>
                )}
              </div>

              {/* English */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                <span className="text-sm font-medium text-gray-700">English Proficiency</span>
                {isEditing ? (
                  <select
                    value={currentData.metrics.english}
                    onChange={(e) => updateMetric('english', e.target.value)}
                    className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="Excellent">Excellent</option>
                    <option value="Good">Good</option>
                    <option value="Average">Average</option>
                    <option value="Low Average">Low Average</option>
                    <option value="Low">Low</option>
                  </select>
                ) : (
                  <span className={`px-3 py-1 rounded-lg text-sm font-medium border ${getMetricColor(currentData.metrics.english)}`}>
                    {currentData.metrics.english}
                  </span>
                )}
              </div>

              {/* Attitude */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                <span className="text-sm font-medium text-gray-700">Attitude</span>
                {isEditing ? (
                  <select
                    value={currentData.metrics.attitude}
                    onChange={(e) => updateMetric('attitude', e.target.value)}
                    className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="Excellent">Excellent</option>
                    <option value="Good">Good</option>
                    <option value="Ok">Ok</option>
                    <option value="Below Average">Below Average</option>
                    <option value="Low">Low</option>
                  </select>
                ) : (
                  <span className={`px-3 py-1 rounded-lg text-sm font-medium border ${getMetricColor(currentData.metrics.attitude)}`}>
                    {currentData.metrics.attitude}
                  </span>
                )}
              </div>

              {/* Aptitude */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                <span className="text-sm font-medium text-gray-700">Aptitude</span>
                {isEditing ? (
                  <select
                    value={currentData.metrics.aptitude}
                    onChange={(e) => updateMetric('aptitude', e.target.value)}
                    className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="High">High</option>
                    <option value="Average">Average</option>
                    <option value="Ok">Ok</option>
                    <option value="Low">Low</option>
                    <option value="Very Low">Very Low</option>
                  </select>
                ) : (
                  <span className={`px-3 py-1 rounded-lg text-sm font-medium border ${getMetricColor(currentData.metrics.aptitude)}`}>
                    {currentData.metrics.aptitude}
                  </span>
                )}
              </div>

              {/* Technical Rating */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-center gap-2">
                  {isEditing ? (
                    <input
                      type="text"
                      value={currentData.metrics.technicalSkill}
                      onChange={(e) => updateMetric('technicalSkill', e.target.value)}
                      className="px-2 py-1 border border-gray-300 rounded text-sm w-24 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      placeholder="Skill"
                    />
                  ) : (
                    <span className="text-sm font-medium text-gray-700">{currentData.metrics.technicalSkill} Rating</span>
                  )}
                </div>
                {isEditing ? (
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      min="0"
                      max="10"
                      value={currentData.metrics.technicalRating}
                      onChange={(e) => updateMetric('technicalRating', Number(e.target.value))}
                      className="w-32"
                    />
                    <span className="text-lg font-bold text-indigo-600 w-12">{currentData.metrics.technicalRating}/10</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      {Array.from({ length: 10 }).map((_, i) => (
                        <div
                          key={i}
                          className={`w-6 h-6 rounded ${
                            i < currentData.metrics.technicalRating
                              ? 'bg-indigo-500'
                              : 'bg-gray-200'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-lg font-bold text-indigo-600">{currentData.metrics.technicalRating}/10</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Summary Text */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Assessment Summary</h3>
            {isEditing ? (
              <textarea
                value={currentData.summaryText}
                onChange={(e) => updateField('summaryText', e.target.value)}
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
              />
            ) : (
              <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {currentData.summaryText}
                </p>
              </div>
            )}
          </div>

          {/* Recommendation */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Recommendation</h3>
            {isEditing ? (
              <select
                value={currentData.recommendation}
                onChange={(e) => updateField('recommendation', e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="Highly Recommended">Highly Recommended</option>
                <option value="Recommended">Recommended</option>
                <option value="Maybe">Maybe</option>
                <option value="Not Recommended">Not Recommended</option>
                <option value="Rejected">Rejected</option>
              </select>
            ) : (
              <div className={`flex items-center gap-3 p-4 rounded-lg border-2 ${getRecommendationColor(currentData.recommendation)}`}>
                {getRecommendationIcon(currentData.recommendation)}
                <span className="font-semibold">{currentData.recommendation}</span>
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="border-t border-gray-200 px-6 py-4 bg-gray-50">
          <div className="flex items-center justify-end gap-3">
            {isEditing ? (
              <>
                <button
                  onClick={handleCancel}
                  className="px-5 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-lg font-medium shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  Save Assessment
                </button>
              </>
            ) : (
              <button
                onClick={handleEdit}
                className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-lg font-medium shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
              >
                <Edit3 className="w-4 h-4" />
                Edit Assessment
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
