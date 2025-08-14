import { useState, useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { calculateFearCategory, type QuizOption } from "@/lib/quiz-data";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface ResultsScreenProps {
  answers: QuizOption[];
  userName: string;
  onRetakeQuiz: () => void;
}

export default function ResultsScreen({
  answers,
  userName,
  onRetakeQuiz,
}: ResultsScreenProps) {
  const [showResults, setShowResults] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: stats } = useQuery({
    queryKey: ["/api/stats"],
    staleTime: 10000,
  });

  const submitMutation = useMutation({
    mutationFn: async (data: {
      answers: string[];
      fearScore: number;
      category: string;
      name?: string;
    }) => {
      const response = await apiRequest("POST", "/api/submit", data);
      return response.json();
    },
    onSuccess: () => {
      // Invalidate stats to refresh the count
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
    },
    onError: (error) => {
      console.error("Failed to submit quiz results:", error);
      toast({
        title: "Submission Failed",
        description:
          "Don't worry, your results are still valid! The quiz worked perfectly.",
        variant: "destructive",
      });
    },
  });

  const results = calculateFearCategory(answers);

  useEffect(() => {
    // Show loading screen first
    const timer = setTimeout(() => {
      setShowResults(true);

      // Submit results to backend
      submitMutation.mutate({
        answers: answers.map((a) => a.value),
        fearScore: results.fearScore,
        category: results.category.name,
        name: userName.trim(),
      });
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (!showResults) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="quiz-card card-shadow rounded-3xl p-8 text-center">
          <div className="text-6xl mb-4 animate-spin">🔮</div>
          <p className="text-xl font-bold text-quiz-dark">
            Calculating your doom level...
          </p>
          <p className="text-gray-600 mt-2">This might take a while... 😅</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="quiz-card card-shadow rounded-3xl p-6 md:p-8 max-w-lg w-full text-center">
        {/* Results Header */}
        <div className="mb-8">
          <div className="text-6xl mb-4 animate-pulse-slow">
            {results.category.emoji}
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-quiz-dark mb-2">
            {userName.trim()}, the Oracle Has Spoken!
          </h1>
          <p className="text-gray-600">
            Your fear level has been calculated...
          </p>
        </div>

        {/* Result Category Card */}
        <div
          className={`bg-gradient-to-r ${results.category.gradientClass} rounded-2xl p-6 mb-6 text-white`}
          data-testid="result-category"
        >
          <div className="text-4xl mb-2">{results.category.emoji}</div>
          <h2
            className="text-2xl font-bold mb-2"
            data-testid="text-category-title"
          >
            {results.category.name}
          </h2>
          <p
            className="text-lg opacity-90"
            data-testid="text-category-description"
          >
            {results.category.description}
          </p>
        </div>

        {/* Fun Stats */}
        <div className="bg-quiz-gray rounded-2xl p-4 mb-6">
          <h3 className="font-bold text-quiz-dark mb-3">Your Fear Profile:</h3>
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <div
                className="text-2xl font-bold text-quiz-dark"
                data-testid="text-fear-score"
              >
                {results.fearScore}%
              </div>
              <div className="text-sm text-gray-600">Fear Level</div>
            </div>
            <div>
              <div
                className="text-2xl font-bold text-quiz-dark"
                data-testid="text-survival-chance"
              >
                {results.survivalChance}%
              </div>
              <div className="text-sm text-gray-600">Survival Rate</div>
            </div>
          </div>
          
          {/* Comparison to Others */}
          {stats?.stats && stats.stats.averageFearScore !== undefined && (
            <div className="mt-4 pt-3 border-t border-gray-300">
              <div className="text-sm text-center">
                {results.fearScore > stats.stats.averageFearScore ? (
                  <span className="text-orange-600 font-medium">
                    📈 You're {results.fearScore - stats.stats.averageFearScore}% more anxious than average
                  </span>
                ) : results.fearScore < stats.stats.averageFearScore ? (
                  <span className="text-green-600 font-medium">
                    📉 You're {stats.stats.averageFearScore - results.fearScore}% less anxious than average
                  </span>
                ) : (
                  <span className="text-blue-600 font-medium">
                    🎯 You're exactly at the average fear level!
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Community Stats */}
        {stats?.stats && (
          <div className="bg-quiz-blue/20 rounded-2xl p-4 mb-6">
            <h3 className="font-bold text-quiz-dark mb-3 text-center">How Others Are Feeling:</h3>
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-quiz-dark" data-testid="text-average-fear">
                  {stats.stats.averageFearScore}%
                </div>
                <div className="text-sm text-gray-600">Average Fear</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-quiz-dark" data-testid="text-total-submissions">
                  {stats.stats.totalResponses}
                </div>
                <div className="text-sm text-gray-600">Total Submissions</div>
              </div>
            </div>
            
            {/* Category Distribution */}
            {Object.keys(stats.stats.categoryStats).length > 0 && (
              <div className="mt-4 pt-3 border-t border-gray-300">
                <div className="text-sm font-medium text-quiz-dark mb-2">Fear Level Distribution:</div>
                <div className="space-y-2">
                  {Object.entries(stats.stats.categoryStats)
                    .sort(([,a], [,b]) => (b as number) - (a as number))
                    .slice(0, 3)
                    .map(([category, count]) => (
                      <div key={category} className="flex justify-between items-center text-sm">
                        <span className="text-gray-600">{category}</span>
                        <span className="font-medium text-quiz-dark">{count as number} people</span>
                      </div>
                    ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Share Reminder */}
        <div className="bg-quiz-yellow/20 rounded-2xl p-4 mb-6">
          <div className="flex items-center justify-center gap-3">
            <span className="text-2xl">📸</span>
            <span className="text-quiz-dark font-medium">
              Screenshot and share with friends!
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={onRetakeQuiz}
            className="w-full bg-quiz-green text-white font-bold py-4 px-8 rounded-2xl button-hover"
            data-testid="button-retake-quiz"
          >
            <span className="flex items-center justify-center gap-3">
              <span>Take Quiz Again</span>
              <span className="text-xl">🔄</span>
            </span>
          </button>
        </div>

        <div className="mt-6 text-xs text-gray-500">
          <p>Results are anonymous • Made with ❤️ for SK Army</p>
          {stats?.stats?.totalResponses && (
            <p className="mt-1">
              You're one of {stats.stats.totalResponses} brave souls who took
              this quiz!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
