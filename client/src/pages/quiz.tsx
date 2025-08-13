import { useState } from "react";
import LandingScreen from "@/components/quiz/LandingScreen";
import QuizScreen from "@/components/quiz/QuizScreen";
import ResultsScreen from "@/components/quiz/ResultsScreen";
import { quizQuestions, type QuizOption } from "@/lib/quiz-data";

type QuizStep = "landing" | "quiz" | "results";

export default function Quiz() {
  const [currentStep, setCurrentStep] = useState<QuizStep>("landing");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizOption[]>([]);
  const [userName, setUserName] = useState("");

  const startQuiz = () => {
    setCurrentStep("quiz");
    setCurrentQuestionIndex(0);
    setAnswers([]);
  };

  const nextQuestion = (selectedOption: QuizOption) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = selectedOption;
    setAnswers(newAnswers);

    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setCurrentStep("results");
    }
  };

  const previousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const resetQuiz = () => {
    setCurrentStep("landing");
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setUserName("");
  };

  return (
    <div className="gradient-bg min-h-screen font-comic">
      {currentStep === "landing" && (
        <LandingScreen onStartQuiz={startQuiz} />
      )}
      
      {currentStep === "quiz" && (
        <QuizScreen
          currentQuestionIndex={currentQuestionIndex}
          answers={answers}
          userName={userName}
          onNextQuestion={nextQuestion}
          onPreviousQuestion={previousQuestion}
          onNameChange={setUserName}
        />
      )}
      
      {currentStep === "results" && (
        <ResultsScreen
          answers={answers}
          userName={userName}
          onRetakeQuiz={resetQuiz}
        />
      )}
    </div>
  );
}
