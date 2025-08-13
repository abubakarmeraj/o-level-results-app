import { useQuery } from "@tanstack/react-query";

interface LandingScreenProps {
  onStartQuiz: () => void;
}

export default function LandingScreen({ onStartQuiz }: LandingScreenProps) {
  const { data: stats } = useQuery({
    queryKey: ["/api/stats"],
    staleTime: 30000, // Refresh every 30 seconds
  });

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="quiz-card card-shadow rounded-3xl p-8 md:p-12 max-w-md w-full text-center">
        {/* Landing Header */}
        <div className="mb-8">
          <div className="text-6xl mb-4 animate-bounce-soft">😏</div>
          <h1 className="text-3xl md:text-4xl font-bold text-quiz-dark mb-4">
            Hey there! Ready for 19th August?
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Your fate awaits… but let's see how scared you really are. 😱
            --Abubakar Here to make you laugh and keep you entertained.
          </p>
        </div>

        {/* Fun Stats Display */}
        <div className="bg-quiz-yellow/20 rounded-2xl p-4 mb-8">
          <div className="flex justify-around text-center">
            <div>
              <div
                className="text-2xl font-bold text-quiz-dark"
                data-testid="text-total-responses"
              >
                {stats?.stats?.totalResponses || 0}
              </div>
              <div className="text-sm text-gray-600">Brave Souls</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-quiz-dark">😰</div>
              <div className="text-sm text-gray-600">Fear Level</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-quiz-dark">5min</div>
              <div className="text-sm text-gray-600">To Doom</div>
            </div>
          </div>
        </div>

        {/* Start Button */}
        <button
          onClick={onStartQuiz}
          className="w-full bg-quiz-orange text-white font-bold py-4 px-8 rounded-2xl text-xl button-hover focus:outline-none focus:ring-4 focus:ring-quiz-orange/50"
          data-testid="button-start-quiz"
        >
          <span className="flex items-center justify-center gap-3">
            <span>Start Quiz</span>
            <span className="text-2xl">🚀</span>
          </span>
        </button>

        <p className="text-sm text-gray-500 mt-4">
          Takes 2-3 minutes • Anonymous & Fun
        </p>
      </div>
    </div>
  );
}
