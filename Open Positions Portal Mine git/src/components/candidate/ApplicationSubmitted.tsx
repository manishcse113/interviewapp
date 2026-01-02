import { CheckCircle2, Mail, Calendar, Sparkles, ArrowRight } from 'lucide-react';

interface ApplicationSubmittedProps {
  email: string;
}

export function ApplicationSubmitted({ email }: ApplicationSubmittedProps) {
  return (
    <div className="h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30 flex items-center justify-center px-12 py-8 overflow-hidden">
      <div className="w-full max-w-7xl">
        {/* Top Section: Success Animation + Message */}
        <div className="grid grid-cols-3 gap-6 mb-6">
          {/* Success Animation */}
          <div className="col-span-1 flex items-center justify-center">
            <div className="relative">
              <div className="w-32 h-32 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full shadow-2xl flex items-center justify-center">
                <CheckCircle2 className="w-16 h-16 text-white" />
              </div>
              <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-emerald-500/20 to-teal-600/20 rounded-full animate-ping"></div>
            </div>
          </div>

          {/* Success Message + Quick Info */}
          <div className="col-span-2 flex flex-col justify-center">
            <h1 className="text-gray-900 mb-3">Application Submitted Successfully!</h1>
            <p className="text-gray-600 mb-4">
              Thank you for applying! Your interview link has been sent to <span className="font-semibold text-[#2465E8]">{email}</span>
            </p>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
                <Mail className="w-4 h-4 text-[#2465E8]" />
                <span className="text-sm text-gray-700">Check your inbox</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg border border-emerald-200">
                <Calendar className="w-4 h-4 text-emerald-600" />
                <span className="text-sm text-gray-700">Join interview anytime</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg border border-orange-200">
                <Sparkles className="w-4 h-4 text-orange-600" />
                <span className="text-sm text-gray-700">~15 minutes total</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content: 4 Column Grid */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          {/* What Happens Next */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-[#2465E8] to-[#8B5CF6] rounded-lg flex items-center justify-center shadow-lg">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <h3 className="text-gray-900 text-sm font-semibold">What Happens Next?</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <div className="w-6 h-6 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xs text-[#2465E8] font-bold">1</span>
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-900">Check Email</p>
                  <p className="text-xs text-gray-600">Including spam folder</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-6 h-6 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xs text-[#2465E8] font-bold">2</span>
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-900">Click Interview Link</p>
                  <p className="text-xs text-gray-600">Whenever you're ready</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-6 h-6 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xs text-[#2465E8] font-bold">3</span>
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-900">Answer Questions</p>
                  <p className="text-xs text-gray-600">5 questions total</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-6 h-6 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xs text-[#2465E8] font-bold">4</span>
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-900">Get Feedback</p>
                  <p className="text-xs text-gray-600">Within 3-5 days</p>
                </div>
              </div>
            </div>
          </div>

          {/* Interview Details */}
          <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl border border-orange-200 p-5">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-5 h-5 text-orange-600" />
              <h4 className="text-gray-900 font-semibold text-sm">Interview Details</h4>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-gray-600 mb-1">Format</p>
                <p className="text-sm text-gray-900 font-semibold">AI-Powered Video Interview</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">Duration</p>
                <p className="text-sm text-gray-900 font-semibold">Approximately 15 minutes</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">Number of Questions</p>
                <p className="text-sm text-gray-900 font-semibold">5 questions (3 min each)</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">Deadline</p>
                <p className="text-sm text-gray-900 font-semibold">No rush - take your time!</p>
              </div>
            </div>
          </div>

          {/* Preparation Tips */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-5">
            <h3 className="text-gray-900 text-sm font-semibold mb-4">💡 Preparation Tips</h3>
            <div className="space-y-2">
              <div className="p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-gray-200">
                <p className="text-xs text-gray-900 font-medium mb-1">📹 Technical Setup</p>
                <p className="text-xs text-gray-600">Working camera & microphone</p>
              </div>
              <div className="p-3 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg border border-gray-200">
                <p className="text-xs text-gray-900 font-medium mb-1">🎯 Environment</p>
                <p className="text-xs text-gray-600">Quiet, well-lit space</p>
              </div>
              <div className="p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-gray-200">
                <p className="text-xs text-gray-900 font-medium mb-1">💼 Preparation</p>
                <p className="text-xs text-gray-600">Review job description</p>
              </div>
              <div className="p-3 bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg border border-gray-200">
                <p className="text-xs text-gray-900 font-medium mb-1">😊 Mindset</p>
                <p className="text-xs text-gray-600">Relax and be yourself</p>
              </div>
            </div>
          </div>

          {/* Email Sent Confirmation */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center shadow-lg">
                <Mail className="w-4 h-4 text-white" />
              </div>
              <h3 className="text-gray-900 text-sm font-semibold">Email Sent</h3>
            </div>
            <div className="space-y-3">
              <div className="p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
                <p className="text-xs text-gray-700 mb-1">
                  <strong>To:</strong> {email}
                </p>
                <p className="text-xs text-gray-700">
                  <strong>Subject:</strong> AI Interview Link
                </p>
              </div>
              <div className="p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                <p className="text-xs text-gray-900 font-medium mb-1">✉️ Not Received?</p>
                <p className="text-xs text-gray-600 mb-2">Check spam folder first</p>
                <button className="w-full px-3 py-2 bg-gradient-to-r from-[#2465E8] to-[#8B5CF6] hover:from-[#1a4fc4] hover:to-[#7C3AED] text-white rounded-lg text-xs font-medium shadow-lg hover:shadow-xl transition-all">
                  Resend Link
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Call to Action */}
        <div className="bg-gradient-to-r from-[#2465E8] to-[#8B5CF6] rounded-xl p-5 text-white shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h4 className="font-semibold mb-1">Need Help?</h4>
              <p className="text-sm text-white/90">
                If you encounter any issues or have questions, feel free to reach out to our support team at <span className="font-semibold">support@techcorp.com</span>
              </p>
            </div>
            <button className="px-6 py-3 bg-white text-[#2465E8] rounded-lg font-medium hover:bg-gray-50 transition-all flex items-center gap-2 text-sm shadow-lg ml-6">
              Contact Support
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}