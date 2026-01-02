import { useState, useEffect } from 'react';
import { Video, Mic, MicOff, VideoOff, Monitor, Circle, Phone } from 'lucide-react';

interface SimplifiedLiveInterviewProps {
  onComplete: () => void;
}

export function SimplifiedLiveInterview({ onComplete }: SimplifiedLiveInterviewProps) {
  const [isRecording, setIsRecording] = useState(true);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);

  // Timer for interview duration
  useEffect(() => {
    const timer = setInterval(() => {
      setDuration((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatDuration = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hrs > 0) {
      return `${hrs}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleEndInterview = () => {
    if (confirm('Are you sure you want to end the interview?')) {
      setIsRecording(false);
      onComplete();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex flex-col">
      {/* Top Bar */}
      <div className="bg-black/40 backdrop-blur-sm px-6 py-3 border-b border-white/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              {isRecording && (
                <>
                  <Circle className="w-3 h-3 text-red-500 fill-red-500 animate-pulse" />
                  <span className="text-sm text-white font-medium">Recording</span>
                </>
              )}
            </div>
            <div className="h-4 w-px bg-white/20"></div>
            <span className="text-sm text-white/80">
              AI Interview Session
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-white/60 text-sm">
              Duration: <span className="text-white font-medium">{formatDuration(duration)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Video Area */}
      <div className="flex-1 p-6 flex items-center justify-center">
        <div className="w-full max-w-7xl">
          <div className="grid grid-cols-2 gap-6">
            {/* AI Interviewer */}
            <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl overflow-hidden aspect-video border border-white/10 shadow-2xl">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 bg-gradient-to-br from-[#2465E8] to-[#8B5CF6] rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl">
                    <span className="text-5xl">🤖</span>
                  </div>
                  <p className="text-white font-medium text-lg">AI Interviewer</p>
                  <div className="flex items-center justify-center gap-2 mt-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                    <span className="text-xs text-white/60">Speaking...</span>
                  </div>
                </div>
              </div>
              
              {/* Name Tag */}
              <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                <p className="text-white text-sm font-medium">AI Assistant</p>
              </div>
            </div>

            {/* Candidate Video */}
            <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl overflow-hidden aspect-video border border-white/10 shadow-2xl">
              {!isVideoOff ? (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl">
                      <Video className="w-16 h-16 text-white" />
                    </div>
                    <p className="text-white/60 text-sm">Your camera feed</p>
                    <div className="flex items-center justify-center gap-2 mt-2">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                      <span className="text-xs text-white/60">Camera Active</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-3">
                      <VideoOff className="w-10 h-10 text-gray-400" />
                    </div>
                    <p className="text-white/60 text-sm">Camera is off</p>
                  </div>
                </div>
              )}

              {/* Name Tag */}
              <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                <p className="text-white text-sm font-medium">You</p>
              </div>

              {/* Muted Indicator */}
              {isMuted && (
                <div className="absolute top-4 right-4 bg-red-500/90 backdrop-blur-sm px-3 py-2 rounded-lg flex items-center gap-2">
                  <MicOff className="w-4 h-4 text-white" />
                  <span className="text-white text-xs font-medium">Muted</span>
                </div>
              )}
            </div>
          </div>

          {/* Instructions Panel */}
          <div className="mt-6 bg-gradient-to-r from-blue-900/30 to-purple-900/30 backdrop-blur-sm rounded-xl p-6 border border-blue-500/20">
            <h4 className="text-white font-medium mb-3 flex items-center gap-2">
              <span className="text-xl">💬</span>
              Interview in Progress
            </h4>
            <p className="text-white/80 text-sm mb-3">
              The AI interviewer will ask you questions verbally. Listen carefully and respond naturally. 
              The number of questions and duration may vary based on your responses.
            </p>
            <ul className="space-y-2 text-sm text-white/70">
              <li>• Speak clearly and maintain eye contact with the camera</li>
              <li>• Take your time to think before answering</li>
              <li>• Be yourself and answer honestly</li>
              <li>• The AI will adapt questions based on your background</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Control Bar */}
      <div className="bg-black/40 backdrop-blur-sm px-6 py-4 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-white/60 text-sm">Open Positions Portal</span>
          </div>

          {/* Center Controls */}
          <div className="flex items-center gap-4">
            {/* Mute Button */}
            <button
              onClick={() => setIsMuted(!isMuted)}
              className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${
                isMuted
                  ? 'bg-red-500 hover:bg-red-600'
                  : 'bg-white/10 hover:bg-white/20 border border-white/20'
              }`}
            >
              {isMuted ? (
                <MicOff className="w-6 h-6 text-white" />
              ) : (
                <Mic className="w-6 h-6 text-white" />
              )}
            </button>

            {/* Video Button */}
            <button
              onClick={() => setIsVideoOff(!isVideoOff)}
              className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${
                isVideoOff
                  ? 'bg-red-500 hover:bg-red-600'
                  : 'bg-white/10 hover:bg-white/20 border border-white/20'
              }`}
            >
              {isVideoOff ? (
                <VideoOff className="w-6 h-6 text-white" />
              ) : (
                <Video className="w-6 h-6 text-white" />
              )}
            </button>

            {/* Share Screen (disabled for candidate) */}
            <button
              disabled
              className="w-14 h-14 rounded-full flex items-center justify-center bg-white/5 border border-white/10 cursor-not-allowed opacity-50"
              title="Screen sharing not available"
            >
              <Monitor className="w-6 h-6 text-white/40" />
            </button>

            {/* End Interview Button */}
            <button
              onClick={handleEndInterview}
              className="px-6 h-14 bg-red-500 hover:bg-red-600 rounded-full flex items-center gap-2 text-white font-medium transition-all shadow-lg hover:shadow-xl ml-4"
            >
              <Phone className="w-5 h-5 rotate-[135deg]" />
              End Interview
            </button>
          </div>

          <div className="w-24"></div>
        </div>
      </div>
    </div>
  );
}
