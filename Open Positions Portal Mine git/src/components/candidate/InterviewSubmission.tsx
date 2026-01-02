import { CheckCircle2, Sparkles, ArrowRight, Clock, Mail } from 'lucide-react';

interface InterviewSubmissionProps {
  onReturnDashboard: () => void;
}

export function InterviewSubmission({ onReturnDashboard }: InterviewSubmissionProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl text-center">
        {/* Success Animation */}
        <div className="mb-8 relative">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full shadow-2xl mb-6 animate-bounce">
            <CheckCircle2 className="w-12 h-12 text-white" />
          </div>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-gradient-to-br from-emerald-500/20 to-teal-600/20 rounded-full animate-ping"></div>
        </div>

        {/* Success Message */}
        <div className="mb-8">
          <h1 className="text-gray-900 mb-3">Interview Submitted Successfully!</h1>
          <p className="text-gray-600 text-lg mb-6">
            Great job! Your responses have been recorded and will be reviewed by our team.
          </p>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 gap-4 mb-8">
          {/* What Happens Next */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6 text-left">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#2465E8] to-[#8B5CF6] rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900 mb-2">What Happens Next?</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs text-[#2465E8] font-bold">1</span>
                    </div>
                    <div>
                      <p className="text-sm text-gray-900 font-medium">AI Analysis</p>
                      <p className="text-sm text-gray-600">Our AI will evaluate your responses based on communication, content, and confidence</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs text-[#2465E8] font-bold">2</span>
                    </div>
                    <div>
                      <p className="text-sm text-gray-900 font-medium">Human Review</p>
                      <p className="text-sm text-gray-600">Our hiring team will review the AI analysis and your interview recording</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs text-[#2465E8] font-bold">3</span>
                    </div>
                    <div>
                      <p className="text-sm text-gray-900 font-medium">Results & Feedback</p>
                      <p className="text-sm text-gray-600">You'll receive an email with your results within 3-5 business days</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline Card */}
          <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl border border-orange-200 p-6 text-left">
            <div className="flex items-center gap-3 mb-3">
              <Clock className="w-5 h-5 text-orange-600" />
              <h4 className="text-gray-900 font-medium">Expected Timeline</h4>
            </div>
            <p className="text-sm text-gray-700">
              We typically review applications within <span className="font-semibold text-orange-700">3-5 business days</span>. 
              You'll receive an email notification as soon as your results are ready.
            </p>
          </div>

          {/* Email Confirmation */}
          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border border-emerald-200 p-6 text-left">
            <div className="flex items-center gap-3 mb-3">
              <Mail className="w-5 h-5 text-emerald-600" />
              <h4 className="text-gray-900 font-medium">Confirmation Sent</h4>
            </div>
            <p className="text-sm text-gray-700">
              We've sent a confirmation email to <span className="font-semibold text-emerald-700">your@email.com</span>. 
              Please check your spam folder if you don't see it in your inbox.
            </p>
          </div>
        </div>

        {/* Tips While Waiting */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6 mb-8 text-left">
          <h3 className="text-gray-900 mb-4 text-center">While You Wait...</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-gray-200">
              <p className="text-sm text-gray-900 font-medium mb-1">✨ Explore Other Opportunities</p>
              <p className="text-xs text-gray-600">Check out other open positions that match your skills</p>
            </div>
            <div className="p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border border-gray-200">
              <p className="text-sm text-gray-900 font-medium mb-1">📚 Improve Your Skills</p>
              <p className="text-xs text-gray-600">Take advantage of our free interview prep resources</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={onReturnDashboard}
            className="px-8 py-3 bg-gradient-to-r from-[#2465E8] to-[#8B5CF6] hover:from-[#1a4fc4] hover:to-[#7C3AED] text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
          >
            Return to Dashboard
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Footer Message */}
        <p className="text-sm text-gray-500 mt-8">
          Thank you for your patience! We're excited to review your interview.
        </p>
      </div>
    </div>
  );
}
