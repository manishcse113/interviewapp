import { Camera, Mic, CheckCircle2, AlertCircle, Play } from 'lucide-react';
import { useState } from 'react';

interface InterviewInstructionsProps {
  onStart: () => void;
}

export function InterviewInstructions({ onStart }: InterviewInstructionsProps) {
  const [cameraChecked, setCameraChecked] = useState(false);
  const [micChecked, setMicChecked] = useState(false);

  const handleCheckCamera = () => {
    setCameraChecked(true);
  };

  const handleCheckMic = () => {
    setMicChecked(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#2465E8] to-[#8B5CF6] rounded-2xl shadow-lg mb-4">
            <Play className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-gray-900 mb-2">Interview Instructions</h1>
          <p className="text-gray-600">Please read carefully before starting your interview</p>
        </div>

        {/* Instructions Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8 mb-6">
          {/* Interview Details */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="p-4 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl border border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Questions</p>
              <p className="text-2xl text-gray-900 font-bold">5</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl border border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Time per Question</p>
              <p className="text-2xl text-gray-900 font-bold">3 min</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl border border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Total Duration</p>
              <p className="text-2xl text-gray-900 font-bold">~15 min</p>
            </div>
          </div>

          {/* Important Rules */}
          <div className="space-y-4 mb-8">
            <h3 className="text-gray-900">Important Rules</h3>
            
            <div className="flex gap-3 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-200">
              <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-gray-900 font-medium mb-1">One Attempt Only</p>
                <p className="text-sm text-gray-600">You cannot retake the interview once started</p>
              </div>
            </div>

            <div className="flex gap-3 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-200">
              <CheckCircle2 className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-gray-900 font-medium mb-1">Stay Focused</p>
                <p className="text-sm text-gray-600">Keep your camera on and stay in frame throughout</p>
              </div>
            </div>

            <div className="flex gap-3 p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border border-emerald-200">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-gray-900 font-medium mb-1">Answer Clearly</p>
                <p className="text-sm text-gray-600">Speak clearly and provide structured answers</p>
              </div>
            </div>

            <div className="flex gap-3 p-4 bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl border border-orange-200">
              <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-gray-900 font-medium mb-1">Time Management</p>
                <p className="text-sm text-gray-600">Watch the timer and pace your responses accordingly</p>
              </div>
            </div>
          </div>

          {/* Camera & Mic Check */}
          <div className="space-y-4 mb-8">
            <h3 className="text-gray-900">System Check</h3>
            
            <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <Camera className="w-5 h-5 text-gray-600" />
                  <div>
                    <p className="text-sm text-gray-900 font-medium">Camera</p>
                    <p className="text-xs text-gray-600">Required for video recording</p>
                  </div>
                </div>
                {cameraChecked ? (
                  <div className="flex items-center gap-2 text-emerald-600">
                    <CheckCircle2 className="w-5 h-5" />
                    <span className="text-sm font-medium">Working</span>
                  </div>
                ) : (
                  <button
                    onClick={handleCheckCamera}
                    className="px-3 py-1.5 bg-[#2465E8] hover:bg-[#1a4fc4] text-white rounded-lg text-sm transition-all"
                  >
                    Test Camera
                  </button>
                )}
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Mic className="w-5 h-5 text-gray-600" />
                  <div>
                    <p className="text-sm text-gray-900 font-medium">Microphone</p>
                    <p className="text-xs text-gray-600">Required for audio recording</p>
                  </div>
                </div>
                {micChecked ? (
                  <div className="flex items-center gap-2 text-emerald-600">
                    <CheckCircle2 className="w-5 h-5" />
                    <span className="text-sm font-medium">Working</span>
                  </div>
                ) : (
                  <button
                    onClick={handleCheckMic}
                    className="px-3 py-1.5 bg-[#2465E8] hover:bg-[#1a4fc4] text-white rounded-lg text-sm transition-all"
                  >
                    Test Mic
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Tips */}
          <div className="p-5 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border border-emerald-200">
            <h4 className="text-sm text-emerald-900 font-medium mb-2">💡 Pro Tips</h4>
            <ul className="space-y-1 text-sm text-emerald-800">
              <li>• Find a quiet, well-lit space</li>
              <li>• Ensure stable internet connection</li>
              <li>• Keep water nearby</li>
              <li>• Take a deep breath and be yourself!</li>
            </ul>
          </div>
        </div>

        {/* Start Button */}
        <div className="flex items-center justify-center gap-4">
          <button className="px-6 py-3 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-xl transition-all font-medium">
            Go Back
          </button>
          <button
            onClick={onStart}
            disabled={!cameraChecked || !micChecked}
            className="px-8 py-3 bg-gradient-to-r from-[#2465E8] to-[#8B5CF6] hover:from-[#1a4fc4] hover:to-[#7C3AED] text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <Play className="w-5 h-5" />
            Start Interview
          </button>
        </div>

        {!cameraChecked || !micChecked ? (
          <p className="text-center text-sm text-gray-500 mt-4">
            Please complete camera and microphone checks to continue
          </p>
        ) : null}
      </div>
    </div>
  );
}
