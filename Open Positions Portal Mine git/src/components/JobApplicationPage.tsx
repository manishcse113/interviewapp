import { useState } from 'react';
import { X, Upload, User, Mail, Phone, Linkedin, Github, FileText, Loader2, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';
import type { Job } from '../types';

interface JobApplicationPageProps {
  job: Job;
  onSuccess: () => void;
  onNoMatch: () => void;
  onViewOtherJobs?: () => void;
}

type ApplicationTab = 'upload' | 'manual';
type ApplicationStep = 'form' | 'analyzing' | 'match';

export function JobApplicationPage({ job, onSuccess, onNoMatch, onViewOtherJobs }: JobApplicationPageProps) {
  const [activeTab, setActiveTab] = useState<ApplicationTab>('upload');
  const [step, setStep] = useState<ApplicationStep>('form');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [matchScore, setMatchScore] = useState(0);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    linkedin: '',
    github: '',
    currentCompany: '',
    currentRole: '',
    experience: '',
    expectedSalary: '',
    noticePeriod: '',
    whyInterested: '',
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && (file.type === 'application/pdf' || file.name.endsWith('.pdf'))) {
      setSelectedFile(file);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleSubmit = () => {
    setStep('analyzing');

    // Simulate AI analysis
    setTimeout(() => {
      const score = Math.floor(Math.random() * 26) + 70;
      setMatchScore(score);

      if (score >= 75) {
        setStep('match');
      } else {
        onNoMatch();
      }
    }, 2500);
  };

  const isFormValid = 
    formData.fullName && 
    formData.email && 
    formData.phone && 
    formData.experience &&
    (activeTab === 'manual' || selectedFile);

  if (step === 'analyzing') {
    return (
      <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center space-y-8"
        >
          <div className="w-24 h-24 bg-[#0066FF]/10 rounded-2xl flex items-center justify-center mx-auto shadow-sm">
            <Loader2 className="w-12 h-12 text-[#0066FF] animate-spin" />
          </div>
          <div>
            <h3 className="text-gray-900 mb-3">Analyzing Your Resume</h3>
            <p className="text-gray-600 leading-relaxed">
              Our AI is matching your skills and experience with the job requirements...
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  if (step === 'match') {
    return (
      <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl w-full space-y-8"
        >
          <div className="text-center space-y-5">
            <div className="w-24 h-24 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto shadow-sm border border-emerald-100">
              <CheckCircle className="w-12 h-12 text-emerald-600" />
            </div>
            <div>
              <h3 className="text-gray-900 mb-3">Great Match!</h3>
              <p className="text-gray-600 leading-relaxed">
                Your profile matches {matchScore}% with this position
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 space-y-5 border border-gray-200/80 shadow-sm">
            <h4 className="text-gray-900">Key Matches</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-gray-900">Relevant Skills</p>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {job.skills.slice(0, 3).join(', ')}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-gray-900">Experience Level</p>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Matches {job.experienceLevel} requirements
                  </p>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={onSuccess}
            className="w-full px-6 py-4 bg-[#0066FF] hover:bg-[#0052CC] text-white rounded-xl transition-all shadow-sm hover:shadow-lg hover:shadow-[#0066FF]/20 active:scale-[0.98]"
          >
            Continue to Schedule Interview
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8 flex items-start justify-between">
          <div>
            <h1 className="text-gray-900 mb-3">{job.title}</h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <span>🏢</span>
                <span>{job.company}</span>
              </div>
              <div className="flex items-center gap-2">
                <span>📍</span>
                <span>{job.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <span>💰</span>
                <span>${job.salaryRange.min / 1000}k - ${job.salaryRange.max / 1000}k</span>
              </div>
            </div>
          </div>
          {onViewOtherJobs && (
            <button
              onClick={onViewOtherJobs}
              className="px-5 py-2.5 bg-[#0066FF] text-white rounded-xl hover:bg-[#0052CC] transition-all shadow-sm hover:shadow-lg hover:shadow-[#0066FF]/20 whitespace-nowrap"
            >
              View Other Job Openings
            </button>
          )}
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left: Form */}
          <div className="space-y-6">
            {/* Tabs */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setActiveTab('upload')}
                className={`flex items-center justify-center gap-2.5 px-4 py-3.5 rounded-xl border transition-all shadow-sm ${
                  activeTab === 'upload'
                    ? 'bg-[#0066FF]/5 border-[#0066FF] text-[#0066FF] shadow-[#0066FF]/10'
                    : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <Upload className="w-5 h-5" />
                <span>Upload CV</span>
              </button>
              <button
                onClick={() => setActiveTab('manual')}
                className={`flex items-center justify-center gap-2.5 px-4 py-3.5 rounded-xl border transition-all shadow-sm ${
                  activeTab === 'manual'
                    ? 'bg-[#0066FF]/5 border-[#0066FF] text-[#0066FF] shadow-[#0066FF]/10'
                    : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <FileText className="w-5 h-5" />
                <span>Fill Manually</span>
              </button>
            </div>

            {/* Upload Area */}
            {activeTab === 'upload' && (
              <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                className="border-2 border-dashed border-gray-300 rounded-2xl p-12 text-center hover:border-[#0066FF] hover:bg-[#0066FF]/5 transition-all cursor-pointer"
              >
                <input
                  type="file"
                  id="cv-upload"
                  accept=".pdf"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <label htmlFor="cv-upload" className="cursor-pointer">
                  {selectedFile ? (
                    <div className="space-y-3">
                      <FileText className="w-12 h-12 text-[#0066FF] mx-auto" />
                      <p className="text-gray-900">{selectedFile.name}</p>
                      <p className="text-sm text-gray-500">
                        {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <Upload className="w-12 h-12 text-gray-400 mx-auto" />
                      <p className="text-gray-900">Click to upload</p>
                      <p className="text-sm text-gray-500">PDF only, max 5MB</p>
                    </div>
                  )}
                </label>
              </div>
            )}

            {/* Personal Information */}
            <div className="space-y-5">
              <div className="flex items-center gap-2.5">
                <h3 className="text-gray-900">Personal Information</h3>
                <div className="w-5 h-5 rounded-full border border-gray-300 flex items-center justify-center">
                  <span className="text-xs text-gray-500">i</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-2.5">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="John Doe"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 focus:border-[#0066FF] text-sm transition-all shadow-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2.5">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 focus:border-[#0066FF] text-sm transition-all shadow-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-2.5">
                    Phone <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 focus:border-[#0066FF] text-sm transition-all shadow-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2.5">LinkedIn</label>
                  <div className="relative">
                    <Linkedin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="linkedin.com/in/yourprofile"
                      value={formData.linkedin}
                      onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 focus:border-[#0066FF] text-sm transition-all shadow-sm"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2.5">GitHub</label>
                <div className="relative">
                  <Github className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="github.com/yourprofile"
                    value={formData.github}
                    onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 focus:border-[#0066FF] text-sm transition-all shadow-sm"
                  />
                </div>
              </div>
            </div>

            {/* Professional Information */}
            <div className="space-y-5">
              <h3 className="text-gray-900">Professional Information</h3>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-2.5">Current Company</label>
                  <input
                    type="text"
                    placeholder="Company Name"
                    value={formData.currentCompany}
                    onChange={(e) => setFormData({ ...formData, currentCompany: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 focus:border-[#0066FF] text-sm transition-all shadow-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2.5">Current Role</label>
                  <input
                    type="text"
                    placeholder="Your Position"
                    value={formData.currentRole}
                    onChange={(e) => setFormData({ ...formData, currentRole: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 focus:border-[#0066FF] text-sm transition-all shadow-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-2.5">
                    Experience <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 focus:border-[#0066FF] text-sm text-gray-600 transition-all shadow-sm"
                  >
                    <option value="">Select</option>
                    <option value="0-1">0-1 years</option>
                    <option value="1-3">1-3 years</option>
                    <option value="3-5">3-5 years</option>
                    <option value="5-10">5-10 years</option>
                    <option value="10+">10+ years</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2.5">Expected Salary</label>
                  <input
                    type="text"
                    placeholder="$120k - $150k"
                    value={formData.expectedSalary}
                    onChange={(e) => setFormData({ ...formData, expectedSalary: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 focus:border-[#0066FF] text-sm transition-all shadow-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2.5">Notice Period</label>
                <select
                  value={formData.noticePeriod}
                  onChange={(e) => setFormData({ ...formData, noticePeriod: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 focus:border-[#0066FF] text-sm text-gray-600 transition-all shadow-sm"
                >
                  <option value="">Select</option>
                  <option value="immediate">Immediate</option>
                  <option value="2weeks">2 weeks</option>
                  <option value="1month">1 month</option>
                  <option value="2months">2 months</option>
                  <option value="3months">3 months</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2.5">Why are you interested?</label>
                <textarea
                  placeholder="Tell us why you're interested..."
                  value={formData.whyInterested}
                  onChange={(e) => setFormData({ ...formData, whyInterested: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 focus:border-[#0066FF] text-sm resize-none transition-all shadow-sm"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              disabled={!isFormValid}
              className="w-full px-6 py-4 bg-[#0066FF] hover:bg-[#0052CC] text-white rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-lg hover:shadow-[#0066FF]/20 active:scale-[0.98]"
            >
              Submit Application
            </button>
          </div>

          {/* Right: Job Description */}
          <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-200/80 h-fit sticky top-8 shadow-sm">
            <h3 className="text-gray-900 mb-5">Job Description</h3>
            <div className="space-y-6 text-sm">
              <div>
                <p className="text-gray-700 leading-relaxed">{job.description}</p>
              </div>
              
              <div>
                <p className="text-gray-900 mb-3">Required Skills:</p>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 bg-white border border-gray-200/80 rounded-lg text-gray-700 shadow-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-gray-900 mb-3">Details:</p>
                <ul className="space-y-2.5 text-gray-600">
                  <li>• Experience Level: {job.experienceLevel}</li>
                  <li>• Work Model: {job.location === 'Remote' ? 'Hybrid/Remote' : 'On-site'}</li>
                  <li>• Employment Type: {job.employmentType}</li>
                  <li>• Salary: ${job.salaryRange.min / 1000}k - ${job.salaryRange.max / 1000}k</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}