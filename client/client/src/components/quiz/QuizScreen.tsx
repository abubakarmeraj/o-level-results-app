import { useState, useEffect } from "react";
import { quizQuestions, warningMessages, type QuizOption } from "@/lib/quiz-data";

interface QuizScreenProps {
  currentQuestionIndex: number;
  answers: QuizOption[];
  userName: string;
  onNextQuestion: (selectedOption: QuizOption) => void;
  onPreviousQuestion: () => void;
  onNameChange: (name: string) => void;
}

export default function QuizScreen({ 
  currentQuestionIndex, 
  answers, 
  userName,
  onNextQuestion, 
  onPreviousQuestion,
  onNameChange
}: QuizScreenProps) {
  const [selectedOption, setSelectedOption] = useState<QuizOption | null>(null);
  const [showWarning, setShowWarning] = useState(false);
  const [warningText, setWarningText] = useState("");

  const currentQuestion = quizQuestions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;

  // Reset selected option when question changes
  useEffect(() => {
    setSelectedOption(answers[currentQuestionIndex] || null);
  }, [currentQuestionIndex, answers]);

  // Show warning message between questions
  useEffect(() => {
    if (currentQuestionIndex > 0 && Math.random() > 0.6) {
      const randomMessage = warningMessages[Math.floor(Math.random() * warningMessages.length)];
      setWarningText(randomMessage);
      setShowWarning(true);
      
      setTimeout(() => {
        setShowWarning(false);
      }, 3000);
    }
  }, [currentQuestionIndex]);

  const handleOptionSelect = (option: QuizOption) => {
    setSelectedOption(option);
  };

  const handleNext = () => {
    if (selectedOption && userName.trim().length > 0) {
      onNextQuestion(selectedOption);
    }
  };

  const canProceed = selectedOption && userName.trim().length > 0;

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="quiz-card card-shadow rounded-3xl p-6 md:p-8 max-w-lg w-full">
        {/* Name Input */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Enter your name 😊"
            value={userName}
            onChange={(e) => onNameChange(e.target.value)}
            className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none text-quiz-dark font-medium bg-white placeholder-gray-400 ${
              userName.trim().length === 0 ? 'border-quiz-red' : 'border-quiz-gray focus:border-quiz-orange'
            }`}
            data-testid="input-name"
            maxLength={50}
            required
          />
          {userName.trim().length === 0 && (
            <p className="text-quiz-red text-sm mt-2 flex items-center">
              <span className="mr-2">⚠️</span>
              Please enter your name to continue
            </p>
          )}
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600 font-medium">
              Question <span data-testid="text-current-question">{currentQuestionIndex + 1}</span> of {quizQuestions.length}
            </span>
            <span className="text-sm text-gray-600" data-testid="text-progress-percentage">
              {Math.round(progress)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-quiz-orange h-3 rounded-full transition-all duration-500 ease-out" 
              style={{ width: `${progress}%` }}
              data-testid="progress-bar"
            />
          </div>
        </div>

        {/* Warning Message */}
        {showWarning && (
          <div className="bg-quiz-red/10 border-l-4 border-quiz-red rounded-lg p-4 mb-6 animate-shake" data-testid="warning-message">
            <div className="flex items-center">
              <span className="text-2xl mr-3">⚠️</span>
              <span className="text-quiz-red font-medium">{warningText}</span>
            </div>
          </div>
        )}

        {/* Question Container */}
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-quiz-dark mb-6 text-center" data-testid="text-question">
            {currentQuestion.text}
          </h2>

          {/* Answer Options */}
          <div className="space-y-4">
            {currentQuestion.options.map((option, index) => (
              <label 
                key={option.value}
                className={`answer-option flex items-center p-4 rounded-2xl cursor-pointer transition-all duration-300 button-hover ${
                  selectedOption?.value === option.value 
                    ? 'bg-quiz-yellow/50 ring-2 ring-quiz-orange' 
                    : 'bg-quiz-gray hover:bg-quiz-yellow/30'
                }`}
                data-testid={`option-${index}`}
              >
                <input 
                  type="radio" 
                  name={`q${currentQuestion.id}`} 
                  value={option.value}
                  checked={selectedOption?.value === option.value}
                  onChange={() => handleOptionSelect(option)}
                  className="hidden"
                />
                <span className="text-3xl mr-4">{option.emoji}</span>
                <span className="flex-1 text-lg text-quiz-dark">{option.text}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center mt-8">
          <button 
            onClick={onPreviousQuestion}
            className={`bg-gray-400 text-white font-bold py-3 px-6 rounded-xl button-hover disabled:opacity-50 ${
              currentQuestionIndex === 0 ? 'hidden' : ''
            }`}
            data-testid="button-previous"
          >
            ← Previous
          </button>
          
          <div className="flex-1"></div>
          
          <button 
            onClick={handleNext}
            disabled={!canProceed}
            className="bg-quiz-blue text-white font-bold py-3 px-8 rounded-xl button-hover disabled:opacity-50 disabled:cursor-not-allowed"
            data-testid="button-next"
          >
            {currentQuestionIndex === quizQuestions.length - 1 ? 'Finish' : 'Next'} →
          </button>
        </div>
      </div>
    </div>
  );
}
