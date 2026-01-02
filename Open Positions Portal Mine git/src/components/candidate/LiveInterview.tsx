import { useState, useEffect } from 'react';
import { Video, Mic, Clock, ArrowRight, Circle } from 'lucide-react';

interface Question {
  id: number;
  question: string;
  timeLimit: number; // in seconds
}

interface LiveInterviewProps {
  onComplete: () => void;
}

export function LiveInterview({ onComplete }: LiveInterviewProps) {
  const questions: Question[] = [
    { id: 1, question: 'Tell us about yourself and your professional background.', timeLimit: 180 },
    { id: 2, question: 'Describe a challenging project you worked on and how you overcame obstacles.', timeLimit: 180 },
    { id: 3, question: 'What interests you most about this position and our company?', timeLimit: 180 },
    { id: 4, question: 'How do you handle tight deadlines and pressure situations?', timeLimit: 180 },
    { id: 5, question: 'Where do you see yourself in 5 years?', timeLimit: 180 },
  ];

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(questions[0].timeLimit);
  const [isRecording, setIsRecording] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  useEffect(() => {
    let timer: NodeJS.Timeout;
    
    if (isRecording && timeRemaining > 0) {
      timer = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            handleNextQuestion();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [isRecording, timeRemaining]);

  const handleStartRecording = () => {
    setIsRecording(true);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setTimeRemaining(questions[currentQuestionIndex + 1].timeLimit);
      setIsRecording(false);
    } else {
      onComplete();
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getTimeColor = () => {
    if (timeRemaining > 60) return 'text-emerald-600';
    if (timeRemaining > 30) return 'text-orange-600';
    return 'text-red-600';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center p-6">
      <div className="w-full max-w-6xl">
        {/* Top Bar */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 mb-6 border border-white/20">
          <div className="flex items-center justify-between">
            {/* Progress */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Circle className="w-3 h-3 text-red-500 fill-red-500 animate-pulse" />
                <span className="text-sm text-white font-medium">Recording</span>
              </div>
              <div className="text-sm text-white/80">
                Question {currentQuestionIndex + 1} of {questions.length}
              </div>
            </div>

            {/* Timer */}
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-white/80" />
              <span className={`text-2xl font-bold ${getTimeColor()}`}>
                {formatTime(timeRemaining)}
              </span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4 h-2 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#2465E8] to-[#8B5CF6] rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-2 gap-6">
          {/* Video Preview */}
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-white/10 flex items-center justify-center aspect-video">
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-[#2465E8] to-[#8B5CF6] rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl">
                <Video className="w-12 h-12 text-white" />
              </div>
              <p className="text-white/60 text-sm">Your camera feed</p>
              <div className="flex items-center justify-center gap-2 mt-4">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                <span className="text-xs text-white/60">Camera Active</span>
              </div>
            </div>
          </div>

          {/* Question Panel */}
          <div className="space-y-6">
            {/* Question Card */}
            <div className="bg-white rounded-2xl p-8 shadow-2xl border border-gray-200">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-[#2465E8] to-[#8B5CF6] rounded-lg flex items-center justify-center text-white font-bold">
                  {currentQuestionIndex + 1}
                </div>
                <span className="text-sm text-gray-500">Question</span>
              </div>
              
              <h2 className="text-gray-900 mb-6 leading-relaxed">
                {currentQuestion.question}
              </h2>

              {!isRecording ? (
                <button
                  onClick={handleStartRecording}
                  className="w-full py-4 bg-gradient-to-r from-[#2465E8] to-[#8B5CF6] hover:from-[#1a4fc4] hover:to-[#7C3AED] text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                >
                  <Mic className="w-5 h-5" />
                  Start Recording Answer
                </button>
              ) : (
                <button
                  onClick={handleNextQuestion}
                  className="w-full py-4 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                >
                  {currentQuestionIndex < questions.length - 1 ? (
                    <>
                      Next Question
                      <ArrowRight className="w-5 h-5" />
                    </>
                  ) : (
                    <>
                      Complete Interview
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              )}
            </div>

            {/* Recording Tips */}
            <div className="bg-gradient-to-r from-emerald-900/50 to-teal-900/50 backdrop-blur-sm rounded-xl p-6 border border-emerald-500/20">
              <h4 className="text-white font-medium mb-3">💡 Tips for a Great Answer</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li>• Take a moment to organize your thoughts</li>
                <li>• Speak clearly and at a natural pace</li>
                <li>• Use specific examples when possible</li>
                <li>• Stay within the time limit</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Controls */}
        <div className="mt-6 bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-white/80">
                <Video className="w-5 h-5" />
                <span className="text-sm">Camera On</span>
              </div>
              <div className="flex items-center gap-2 text-white/80">
                <Mic className="w-5 h-5" />
                <span className="text-sm">Microphone On</span>
              </div>
            </div>
            <button className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg text-sm transition-all border border-red-500/30">
              End Interview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
