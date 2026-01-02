import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Upload, CheckCircle, Loader2, FileText, User, Mail, Phone, Linkedin, Github, Building2, Briefcase } from 'lucide-react';
import type { Job } from '../types';

interface ApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  job: Job | null;
}

type ApplicationStep = 'form' | 'analyzing' | 'match' | 'no-match' | 'schedule' | 'confirmed' | 'submitted';
type ApplicationTab = 'upload' | 'manual';

interface TimeSlot {
  time: string;
  available: number;
  total: number;
  status: 'Available' | 'Almost Full';
}

interface DateOption {
  day: string;
  date: number;
  month: string;
}

export function ApplicationModal({ isOpen, onClose, job }: ApplicationModalProps) {
  const [step, setStep] = useState<ApplicationStep>('form');
  const [activeTab, setActiveTab] = useState<ApplicationTab>('upload');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [matchScore, setMatchScore] = useState(0);
  const [selectedDate, setSelectedDate] = useState<DateOption | null>(null);
  const [selectedTime, setSelectedTime] = useState<TimeSlot | null>(null);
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

  if (!job) return null;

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
    // Start analyzing
    setStep('analyzing');

    // Simulate AI analysis
    setTimeout(() => {
      const score = Math.floor(Math.random() * 26) + 70;
      setMatchScore(score);

      if (score >= 75) {
        setStep('match');
      } else {
        setStep('no-match');
      }
    }, 2500);
  };

  const handleScheduleInterview = () => {
    setStep('schedule');
  };

  const handleConfirmSchedule = () => {
    setStep('confirmed');
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText('https://ai-interview.com/meeting/7dxurf');
    alert('Meeting link copied to clipboard!');
  };

  const handleClose = () => {
    setStep('form');
    setActiveTab('upload');
    setSelectedFile(null);
    setMatchScore(0);
    setFormData({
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
    onClose();
  };

  const isFormValid = 
    formData.fullName && 
    formData.email && 
    formData.phone && 
    formData.experience &&
    (activeTab === 'manual' || selectedFile);

  // Date options for scheduling
  const dateOptions: DateOption[] = [
    { day: 'Tue', date: 30, month: 'Dec' },
    { day: 'Wed', date: 31, month: 'Dec' },
    { day: 'Thu', date: 1, month: 'Jan' },
    { day: 'Fri', date: 2, month: 'Jan' },
    { day: 'Sat', date: 3, month: 'Jan' },
    { day: 'Sun', date: 4, month: 'Jan' },
    { day: 'Mon', date: 5, month: 'Jan' },
  ];

  // Time slots for scheduling
  const timeSlots: TimeSlot[] = [
    { time: '09:00 AM', available: 5, total: 20, status: 'Available' },
    { time: '10:00 AM', available: 12, total: 20, status: 'Available' },
    { time: '11:00 AM', available: 8, total: 20, status: 'Available' },
    { time: '12:00 PM', available: 15, total: 20, status: 'Almost Full' },
    { time: '01:00 PM', available: 3, total: 20, status: 'Available' },
    { time: '02:00 PM', available: 18, total: 20, status: 'Almost Full' },
    { time: '03:00 PM', available: 7, total: 20, status: 'Available' },
    { time: '04:00 PM', available: 10, total: 20, status: 'Available' },
  ];

  const currentStepNumber = 
    step === 'form' ? 1 : 
    step === 'analyzing' || step === 'match' || step === 'no-match' ? 2 : 
    step === 'schedule' ? 2 :
    step === 'confirmed' ? 3 : 1;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50"
          />

          {/* Full Page Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-4 sm:inset-8 md:inset-12 lg:inset-16 bg-white rounded-3xl shadow-2xl z-50 overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="bg-white border-b border-gray-200/80 px-8 py-8 flex-shrink-0 shadow-sm">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h2 className="text-gray-900 mb-3">
                    {step === 'schedule' ? 'Schedule Interview' : 
                     step === 'confirmed' ? 'Interview Confirmation' :
                     job.title}
                  </h2>
                  {step !== 'confirmed' && (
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
                  )}
                </div>
                <button
                  onClick={handleClose}
                  className="p-2.5 hover:bg-gray-100 rounded-xl transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              {/* Step Progress Indicator - Only show on certain steps */}
              {(step === 'schedule' || step === 'confirmed') && (
                <div className="flex items-center justify-center gap-4 mt-8">
                  {[1, 2, 3].map((num, idx) => (
                    <div key={num} className="flex items-center gap-4">
                      <div
                        className={`w-11 h-11 rounded-full flex items-center justify-center transition-all shadow-sm ${
                          num < currentStepNumber
                            ? 'bg-emerald-500 text-white shadow-emerald-500/20'
                            : num === currentStepNumber
                            ? 'bg-[#0066FF] text-white shadow-[#0066FF]/20'
                            : 'bg-gray-100 text-gray-500'
                        }`}
                      >
                        {num < currentStepNumber ? <CheckCircle className="w-5 h-5" /> : num}
                      </div>
                      {num < 3 && (
                        <div className={`w-16 h-1 rounded-full ${num < currentStepNumber ? 'bg-emerald-500' : 'bg-gray-200'}`} />
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto">
              <div className="max-w-6xl mx-auto px-6 sm:px-8 py-8">
                {step === 'form' && (
                  <div className="grid lg:grid-cols-2 gap-8">
                    {/* Left: Form */}
                    <div className="space-y-6">
                      {/* Tabs */}
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          onClick={() => setActiveTab('upload')}
                          className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg border transition-all ${
                            activeTab === 'upload'
                              ? 'bg-[#E6F0FF] border-[#0066FF] text-[#0066FF]'
                              : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                          }`}
                        >
                          <Upload className="w-5 h-5" />
                          <span>Upload CV</span>
                        </button>
                        <button
                          onClick={() => setActiveTab('manual')}
                          className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg border transition-all ${
                            activeTab === 'manual'
                              ? 'bg-[#E6F0FF] border-[#0066FF] text-[#0066FF]'
                              : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                          }`}
                        >
                          <FileText className="w-5 h-5" />
                          <span>Fill Manually</span>
                        </button>
                      </div>

                      {/* Upload Area - Only show when Upload CV tab is active */}
                      {activeTab === 'upload' && (
                        <div
                          onDrop={handleDrop}
                          onDragOver={handleDragOver}
                          className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-[#0066FF] hover:bg-gray-50 transition-colors cursor-pointer"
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
                              <div className="space-y-2">
                                <FileText className="w-10 h-10 text-[#0066FF] mx-auto" />
                                <p className="text-gray-900">{selectedFile.name}</p>
                                <p className="text-sm text-gray-500">
                                  {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                                </p>
                              </div>
                            ) : (
                              <div className="space-y-2">
                                <Upload className="w-10 h-10 text-gray-400 mx-auto" />
                                <p className="text-gray-900">Click to upload</p>
                                <p className="text-sm text-gray-500">PDF only, max 5MB</p>
                              </div>
                            )}
                          </label>
                        </div>
                      )}

                      {/* Personal Information */}
                      <div className="space-y-4">
                        <div className="flex items-center gap-2">
                          <h3 className="text-gray-900">Personal Information</h3>
                          <div className="w-4 h-4 rounded-full border border-gray-300 flex items-center justify-center">
                            <span className="text-xs text-gray-500">i</span>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm text-gray-700 mb-2">
                              Full Name <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                              <input
                                type="text"
                                placeholder="John Doe"
                                value={formData.fullName}
                                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0066FF] text-sm"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm text-gray-700 mb-2">
                              Email <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                              <input
                                type="email"
                                placeholder="you@example.com"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0066FF] text-sm"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm text-gray-700 mb-2">
                              Phone <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                              <input
                                type="tel"
                                placeholder="+1 (555) 000-0000"
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0066FF] text-sm"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm text-gray-700 mb-2">LinkedIn</label>
                            <div className="relative">
                              <Linkedin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                              <input
                                type="text"
                                placeholder="linkedin.com/in/yourprofile"
                                value={formData.linkedin}
                                onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                                className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0066FF] text-sm"
                              />
                            </div>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm text-gray-700 mb-2">GitHub</label>
                          <div className="relative">
                            <Github className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                              type="text"
                              placeholder="github.com/yourprofile"
                              value={formData.github}
                              onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                              className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0066FF] text-sm"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Professional Information */}
                      <div className="space-y-4">
                        <h3 className="text-gray-900">Professional Information</h3>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm text-gray-700 mb-2">Current Company</label>
                            <input
                              type="text"
                              placeholder="Company Name"
                              value={formData.currentCompany}
                              onChange={(e) => setFormData({ ...formData, currentCompany: e.target.value })}
                              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0066FF] text-sm"
                            />
                          </div>

                          <div>
                            <label className="block text-sm text-gray-700 mb-2">Current Role</label>
                            <input
                              type="text"
                              placeholder="Your Position"
                              value={formData.currentRole}
                              onChange={(e) => setFormData({ ...formData, currentRole: e.target.value })}
                              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0066FF] text-sm"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm text-gray-700 mb-2">
                              Experience <span className="text-red-500">*</span>
                            </label>
                            <select
                              value={formData.experience}
                              onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0066FF] text-sm text-gray-600"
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
                            <label className="block text-sm text-gray-700 mb-2">Expected Salary</label>
                            <input
                              type="text"
                              placeholder="$120k - $150k"
                              value={formData.expectedSalary}
                              onChange={(e) => setFormData({ ...formData, expectedSalary: e.target.value })}
                              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0066FF] text-sm"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm text-gray-700 mb-2">Notice Period</label>
                          <select
                            value={formData.noticePeriod}
                            onChange={(e) => setFormData({ ...formData, noticePeriod: e.target.value })}
                            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0066FF] text-sm text-gray-600"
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
                          <label className="block text-sm text-gray-700 mb-2">Why are you interested?</label>
                          <textarea
                            placeholder="Tell us why you're interested..."
                            value={formData.whyInterested}
                            onChange={(e) => setFormData({ ...formData, whyInterested: e.target.value })}
                            rows={4}
                            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0066FF] text-sm resize-none"
                          />
                        </div>
                      </div>

                      {/* Submit Button */}
                      <button
                        onClick={handleSubmit}
                        disabled={!isFormValid}
                        className="w-full px-6 py-3.5 bg-[#0066FF] hover:bg-[#0052CC] text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Submit Application
                      </button>
                    </div>

                    {/* Right: Job Description */}
                    <div className="bg-gray-50 rounded-xl p-6 border border-gray-200 h-fit sticky top-8">
                      <h3 className="text-gray-900 mb-4">Job Description</h3>
                      <div className="space-y-4 text-sm">
                        <div>
                          <p className="text-gray-700 leading-relaxed">{job.description}</p>
                        </div>
                        
                        <div>
                          <p className="text-gray-900 mb-2">Required Skills:</p>
                          <div className="flex flex-wrap gap-2">
                            {job.skills.map((skill) => (
                              <span
                                key={skill}
                                className="px-3 py-1 bg-white border border-gray-200 rounded-full text-gray-700"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <p className="text-gray-900 mb-2">Details:</p>
                          <ul className="space-y-2 text-gray-600">
                            <li>• Experience Level: {job.experienceLevel}</li>
                            <li>• Work Model: {job.location === 'Remote' ? 'Hybrid/Remote' : 'On-site'}</li>
                            <li>• Employment Type: {job.employmentType}</li>
                            <li>• Salary: ${job.salaryRange.min / 1000}k - ${job.salaryRange.max / 1000}k</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Analyzing Step */}
                {step === 'analyzing' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="py-16 text-center space-y-8"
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
                )}

                {/* Match Step */}
                {step === 'match' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8"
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

                    {/* Match Details */}
                    <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 space-y-5 border border-gray-200/80 shadow-sm">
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
                        <div className="flex items-start gap-4">
                          <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-gray-900">Industry Background</p>
                            <p className="text-sm text-gray-600 leading-relaxed">
                              Strong alignment with {job.roleType}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Next Steps */}
                    <div className="space-y-4">
                      <button
                        onClick={handleScheduleInterview}
                        className="w-full px-6 py-4 bg-[#0066FF] hover:bg-[#0052CC] text-white rounded-xl transition-all shadow-sm hover:shadow-lg hover:shadow-[#0066FF]/20 active:scale-[0.98]"
                      >
                        Schedule AI Interview
                      </button>
                      <p className="text-center text-sm text-gray-500 leading-relaxed">
                        No scheduling needed · Average completion time: 25 min
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* No Match Step */}
                {step === 'no-match' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                  >
                    <div className="text-center space-y-4">
                      <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto">
                        <FileText className="w-10 h-10 text-yellow-600" />
                      </div>
                      <div>
                        <h3 className="text-gray-900 mb-2">Partial Match</h3>
                        <p className="text-gray-600">
                          Your profile matches {matchScore}% with this position. We recommend exploring
                          other opportunities that better match your skills.
                        </p>
                      </div>
                    </div>

                    {/* Suggestions */}
                    <div className="bg-gray-50 rounded-lg p-6 space-y-4">
                      <h4 className="text-gray-900">We found these might be a better fit:</h4>
                      <div className="space-y-2">
                        <button className="w-full text-left p-3 bg-white border border-gray-200 rounded-lg hover:border-[#0066FF] hover:bg-gray-50 transition-colors">
                          <p className="text-gray-900">{job.roleType} roles at similar companies</p>
                        </button>
                        <button className="w-full text-left p-3 bg-white border border-gray-200 rounded-lg hover:border-[#0066FF] hover:bg-gray-50 transition-colors">
                          <p className="text-gray-900">Entry to Mid-level positions</p>
                        </button>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3">
                      <button
                        onClick={handleClose}
                        className="flex-1 px-6 py-3 bg-[#0066FF] hover:bg-[#0052CC] text-white rounded-lg transition-colors"
                      >
                        Browse Other Positions
                      </button>
                      <button
                        onClick={() => setStep('upload')}
                        className="flex-1 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-900 rounded-lg transition-colors"
                      >
                        Try Again
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* Submitted Step */}
                {step === 'submitted' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center space-y-6"
                  >
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle className="w-10 h-10 text-green-600" />
                    </div>
                    <div>
                      <h3 className="text-gray-900 mb-2">Application Submitted!</h3>
                      <p className="text-gray-600">
                        You'll receive a confirmation email with next steps shortly.
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* Schedule Interview Step */}
                {step === 'schedule' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                  >
                    {/* Info Banner */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full border-2 border-blue-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs text-blue-500">i</span>
                      </div>
                      <p className="text-sm text-gray-700">
                        Up to 20 candidates per slot · AI handles individually
                      </p>
                    </div>

                    {/* Select Date */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded bg-black text-white flex items-center justify-center">
                          <span className="text-xs">📅</span>
                        </div>
                        <h3 className="text-gray-900">Select Date</h3>
                      </div>

                      <div className="grid grid-cols-7 gap-3">
                        {dateOptions.map((date, idx) => (
                          <button
                            key={idx}
                            onClick={() => setSelectedDate(date)}
                            className={`p-4 rounded-lg border-2 transition-all text-center ${
                              selectedDate?.date === date.date
                                ? 'border-[#0066FF] bg-[#0066FF]/5'
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                          >
                            <p className="text-sm text-gray-600">{date.day}</p>
                            <p className="text-2xl text-gray-900 my-1">{date.date}</p>
                            <p className="text-sm text-gray-600">{date.month}</p>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Select Time */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full border-2 border-black flex items-center justify-center">
                          <span className="text-xs">🕐</span>
                        </div>
                        <h3 className="text-gray-900">Select Time</h3>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {timeSlots.map((slot, idx) => {
                          const percentage = (slot.available / slot.total) * 100;
                          const isAlmostFull = slot.status === 'Almost Full';
                          
                          return (
                            <button
                              key={idx}
                              onClick={() => setSelectedTime(slot)}
                              className={`p-4 rounded-lg border transition-all text-left ${
                                selectedTime?.time === slot.time
                                  ? 'border-[#0066FF] bg-[#0066FF]/5'
                                  : 'border-gray-200 hover:border-gray-300'
                              }`}
                            >
                              <div className="flex items-start justify-between mb-2">
                                <p className="text-gray-900">{slot.time}</p>
                                <span
                                  className={`text-xs px-2 py-1 rounded ${
                                    isAlmostFull
                                      ? 'bg-yellow-100 text-yellow-700'
                                      : 'bg-green-100 text-green-700'
                                  }`}
                                >
                                  {slot.status}
                                </span>
                              </div>
                              <div className="flex items-center gap-1 text-xs text-gray-500 mb-2">
                                <User className="w-3 h-3" />
                                <span>{slot.available}/{slot.total}</span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
                                <div
                                  className={`h-full ${isAlmostFull ? 'bg-yellow-500' : 'bg-green-500'}`}
                                  style={{ width: `${percentage}%` }}
                                />
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4 pt-4">
                      <button
                        onClick={() => setStep('match')}
                        className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-900 rounded-lg transition-colors"
                      >
                        Back
                      </button>
                      <button
                        onClick={handleConfirmSchedule}
                        disabled={!selectedDate || !selectedTime}
                        className="flex-1 px-6 py-3 bg-gradient-to-r from-[#0066FF] to-[#8B5CF6] hover:from-[#0052CC] hover:to-[#7C3AED] text-white rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        <span>Confirm & Schedule</span>
                        <span>→</span>
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* Confirmed Step */}
                {step === 'confirmed' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-2xl mx-auto space-y-6 py-8"
                  >
                    {/* Success Icon */}
                    <div className="text-center space-y-4">
                      <div className="w-24 h-24 bg-green-100 rounded-2xl flex items-center justify-center mx-auto">
                        <CheckCircle className="w-12 h-12 text-green-600" />
                      </div>
                      <div>
                        <h3 className="text-gray-900 mb-2">Interview Scheduled Successfully!</h3>
                        <p className="text-gray-600">
                          Your AI interview has been confirmed. Check your email for details.
                        </p>
                      </div>
                    </div>

                    {/* Interview Details */}
                    <div className="bg-gray-50 rounded-xl p-6 space-y-4">
                      <h4 className="text-gray-900">Interview Details</h4>
                      
                      {/* Position */}
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-[#0066FF] rounded-xl flex items-center justify-center flex-shrink-0">
                          <Briefcase className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 mb-1">Position</p>
                          <p className="text-gray-900">{job.title}</p>
                          <p className="text-sm text-gray-600">{job.company}</p>
                        </div>
                      </div>

                      {/* Date & Time */}
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center flex-shrink-0">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <line x1="16" y1="2" x2="16" y2="6" strokeWidth="2" strokeLinecap="round"/>
                            <line x1="8" y1="2" x2="8" y2="6" strokeWidth="2" strokeLinecap="round"/>
                            <line x1="3" y1="10" x2="21" y2="10" strokeWidth="2" strokeLinecap="round"/>
                          </svg>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 mb-1">Date & Time</p>
                          <p className="text-gray-900">
                            {selectedDate ? `${selectedDate.day}, ${selectedDate.month} ${selectedDate.date}, 2025` : 'Wednesday, December 31, 2025'}
                          </p>
                          <p className="text-sm text-gray-600">{selectedTime?.time || '02:00 PM'}</p>
                        </div>
                      </div>

                      {/* Meeting Link */}
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center flex-shrink-0">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-gray-600 mb-1">Meeting Link</p>
                          <p className="text-[#0066FF] text-sm break-all">https://ai-interview.com/meeting/7dxurf</p>
                          <button
                            onClick={handleCopyLink}
                            className="mt-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <rect x="9" y="9" width="13" height="13" rx="2" ry="2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                            Copy Link
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Email Confirmation */}
                    <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
                      <div className="flex items-start gap-3 mb-4">
                        <Mail className="w-5 h-5 text-yellow-700 flex-shrink-0 mt-0.5" />
                        <h4 className="text-gray-900">Email Confirmation Sent</h4>
                      </div>
                      <p className="text-sm text-gray-700 mb-3">We've sent a confirmation email to with:</p>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li>• Interview date and time</li>
                        <li>• Meeting link to join the AI interview</li>
                        <li>• Calendar invite (.ics file)</li>
                        <li>• Preparation tips and guidelines</li>
                      </ul>
                    </div>

                    {/* Close Button */}
                    <button
                      onClick={handleClose}
                      className="w-full px-6 py-3 bg-[#0066FF] hover:bg-[#0052CC] text-white rounded-lg transition-colors"
                    >
                      Done
                    </button>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}