import { useState } from 'react';
import { Briefcase, MapPin, DollarSign, Clock, Users, Mail, Phone, User, Upload, ArrowRight, CheckCircle2 } from 'lucide-react';

interface JobApplicationFormProps {
  onSubmit: (email: string) => void;
}

export function JobApplicationForm({ onSubmit }: JobApplicationFormProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    experience: '',
    currentCompany: '',
    linkedIn: '',
    resume: null as File | null,
  });

  // Mock job data - would come from URL params in real app
  const jobData = {
    id: 'JOB-2025-001',
    title: 'Senior Frontend Engineer',
    company: 'TechCorp Inc.',
    location: 'San Francisco, CA (Remote)',
    type: 'Full-time',
    salary: '$120k - $180k',
    experience: '5+ years',
    department: 'Engineering',
    description: `Build scalable web applications using React, TypeScript, and modern frontend technologies. Work with designers and engineers to create exceptional user experiences.`,
    requirements: [
      '5+ years React & TypeScript experience',
      'Strong web performance optimization skills',
      'Experience with state management',
      'Excellent communication skills',
    ],
    benefits: [
      'Competitive salary & equity',
      'Health, dental & vision insurance',
      'Remote work options',
      'Unlimited PTO',
    ],
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData.email);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, resume: e.target.files[0] });
    }
  };

  return (
    <div className="h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm flex-shrink-0">
        <div className="max-w-7xl mx-auto px-6 py-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-[#2465E8] to-[#8B5CF6] rounded-xl flex items-center justify-center shadow-lg">
              <Briefcase className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-gray-900 font-semibold text-sm">{jobData.company}</h2>
              <p className="text-xs text-gray-600">Job Application</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-4 h-full">
          <div className="grid grid-cols-3 gap-6 h-full">
            {/* Job Description - Left Side (2 columns) */}
            <div className="col-span-2 bg-white rounded-xl shadow-xl border border-gray-200 p-6 overflow-y-auto">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-gray-900 mb-1">{jobData.title}</h1>
                  <p className="text-gray-600 text-sm">{jobData.company}</p>
                </div>
                <span className="px-2.5 py-1 bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700 rounded-lg text-xs font-medium border border-emerald-200">
                  Now Hiring
                </span>
              </div>

              {/* Job Meta */}
              <div className="grid grid-cols-4 gap-2 mb-5">
                <div className="flex items-center gap-2 p-2 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-gray-200">
                  <MapPin className="w-3.5 h-3.5 text-[#2465E8]" />
                  <span className="text-xs text-gray-700">{jobData.location}</span>
                </div>
                <div className="flex items-center gap-2 p-2 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-gray-200">
                  <DollarSign className="w-3.5 h-3.5 text-[#2465E8]" />
                  <span className="text-xs text-gray-700">{jobData.salary}</span>
                </div>
                <div className="flex items-center gap-2 p-2 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-gray-200">
                  <Clock className="w-3.5 h-3.5 text-[#2465E8]" />
                  <span className="text-xs text-gray-700">{jobData.type}</span>
                </div>
                <div className="flex items-center gap-2 p-2 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-gray-200">
                  <Users className="w-3.5 h-3.5 text-[#2465E8]" />
                  <span className="text-xs text-gray-700">{jobData.experience}</span>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-gray-900 text-sm mb-2">About the Role</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">{jobData.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h3 className="text-gray-900 text-sm mb-2">Requirements</h3>
                    <ul className="space-y-1.5">
                      {jobData.requirements.map((item, index) => (
                        <li key={index} className="flex items-start gap-2 text-gray-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#2465E8] flex-shrink-0 mt-0.5" />
                          <span className="text-xs">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-gray-900 text-sm mb-2">Benefits</h3>
                    <ul className="space-y-1.5">
                      {jobData.benefits.map((item, index) => (
                        <li key={index} className="flex items-start gap-2 text-gray-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-purple-600 flex-shrink-0 mt-0.5" />
                          <span className="text-xs">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Application Form - Right Side (1 column) */}
            <div className="col-span-1 bg-white rounded-xl shadow-xl border border-gray-200 p-5 overflow-y-auto">
              <h2 className="text-gray-900 text-sm mb-4">Apply for this Position</h2>
              
              <form onSubmit={handleSubmit} className="space-y-3">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="John Doe"
                      className="w-full pl-9 pr-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#2465E8]/30 focus:border-[#2465E8] transition-all"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@example.com"
                      className="w-full pl-9 pr-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#2465E8]/30 focus:border-[#2465E8] transition-all"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+1 (555) 123-4567"
                      className="w-full pl-9 pr-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#2465E8]/30 focus:border-[#2465E8] transition-all"
                    />
                  </div>
                </div>

                {/* Location */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">Location</label>
                  <div className="relative">
                    <MapPin className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                    <input
                      type="text"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      placeholder="San Francisco, CA"
                      className="w-full pl-9 pr-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#2465E8]/30 focus:border-[#2465E8] transition-all"
                    />
                  </div>
                </div>

                {/* Years of Experience */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">Experience</label>
                  <select
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#2465E8]/30 focus:border-[#2465E8] transition-all"
                  >
                    <option value="">Select experience</option>
                    <option value="0-1">0-1 years</option>
                    <option value="1-3">1-3 years</option>
                    <option value="3-5">3-5 years</option>
                    <option value="5-7">5-7 years</option>
                    <option value="7+">7+ years</option>
                  </select>
                </div>

                {/* Current Company */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">Current Company</label>
                  <input
                    type="text"
                    value={formData.currentCompany}
                    onChange={(e) => setFormData({ ...formData, currentCompany: e.target.value })}
                    placeholder="Current employer"
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#2465E8]/30 focus:border-[#2465E8] transition-all"
                  />
                </div>

                {/* LinkedIn */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">LinkedIn Profile</label>
                  <input
                    type="url"
                    value={formData.linkedIn}
                    onChange={(e) => setFormData({ ...formData, linkedIn: e.target.value })}
                    placeholder="linkedin.com/in/yourprofile"
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#2465E8]/30 focus:border-[#2465E8] transition-all"
                  />
                </div>

                {/* Resume Upload */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">Resume/CV</label>
                  <div className="relative">
                    <input
                      type="file"
                      onChange={handleFileChange}
                      accept=".pdf,.doc,.docx"
                      className="hidden"
                      id="resume-upload"
                    />
                    <label
                      htmlFor="resume-upload"
                      className="flex items-center justify-center gap-2 w-full px-3 py-2.5 bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-[#2465E8] transition-all"
                    >
                      <Upload className="w-3.5 h-3.5 text-gray-600" />
                      <span className="text-xs text-gray-700">
                        {formData.resume ? formData.resume.name : 'Upload Resume'}
                      </span>
                    </label>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-2.5 bg-gradient-to-r from-[#2465E8] to-[#8B5CF6] hover:from-[#1a4fc4] hover:to-[#7C3AED] text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 text-sm"
                >
                  Submit Application
                  <ArrowRight className="w-4 h-4" />
                </button>

                <p className="text-xs text-gray-500 text-center">
                  Interview link will be sent to your email
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}