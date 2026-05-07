'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { AssessmentQuestion } from '@/lib/dashboard-types';
import { ChevronRight, ChevronLeft } from 'lucide-react';

interface AssessmentTestProps {
  questions: AssessmentQuestion[];
  onComplete: (answers: Array<{ questionId: string; answer: string }>) => void;
  isLoading?: boolean;
}

export function AssessmentTest({ questions, onComplete, isLoading = false }: AssessmentTestProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Array<{ questionId: string; answer: string }>>([]);

  const question = questions[currentQuestion];
  const currentAnswer = answers.find((a) => a.questionId === question.id)?.answer || '';

  const handleAnswer = (answer: string) => {
    const existingIndex = answers.findIndex((a) => a.questionId === question.id);
    if (existingIndex >= 0) {
      const newAnswers = [...answers];
      newAnswers[existingIndex].answer = answer;
      setAnswers(newAnswers);
    } else {
      setAnswers([...answers, { questionId: question.id, answer }]);
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    onComplete(answers);
  };

  const isLastQuestion = currentQuestion === questions.length - 1;
  const allAnswered = answers.length === questions.length;

  return (
    <div className="space-y-6">
      {/* Progress */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-foreground/70">
            Question {currentQuestion + 1} of {questions.length}
          </span>
          <span className="text-foreground/70">{Math.round((answers.length / questions.length) * 100)}% Complete</span>
        </div>
        <div className="w-full bg-input rounded-full h-2 overflow-hidden">
          <div
            className="bg-gradient-to-r from-primary to-accent h-full transition-all"
            style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="bg-card border border-border rounded-lg p-6 space-y-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-medium px-2 py-1 rounded-full bg-primary/20 text-primary">
              {question.difficulty.charAt(0).toUpperCase() + question.difficulty.slice(1)}
            </span>
            <span className="text-xs text-foreground/70">{question.category}</span>
          </div>
          <h3 className="text-lg font-medium text-foreground">{question.question}</h3>
        </div>

        {/* Multiple Choice */}
        {question.type === 'multiple-choice' && (
          <div className="space-y-3">
            {question.options?.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(option)}
                className={`w-full text-left px-4 py-3 rounded-lg border transition-colors ${
                  currentAnswer === option
                    ? 'bg-primary/10 border-primary text-primary'
                    : 'border-border bg-input hover:border-primary/50'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        )}

        {/* Coding */}
        {question.type === 'coding' && (
          <textarea
            value={currentAnswer}
            onChange={(e) => handleAnswer(e.target.value)}
            placeholder="Write your code here..."
            className="w-full px-4 py-3 rounded-lg bg-input border border-border text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary font-mono text-sm"
            rows={6}
          />
        )}

        {/* Essay */}
        {question.type === 'essay' && (
          <textarea
            value={currentAnswer}
            onChange={(e) => handleAnswer(e.target.value)}
            placeholder="Write your answer here..."
            className="w-full px-4 py-3 rounded-lg bg-input border border-border text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary text-sm"
            rows={6}
          />
        )}
      </div>

      {/* Navigation */}
      <div className="flex gap-3 justify-between">
        <Button
          onClick={handlePrev}
          disabled={currentQuestion === 0}
          variant="outline"
          className="flex items-center gap-2"
        >
          <ChevronLeft className="w-4 h-4" />
          Previous
        </Button>

        <div className="flex gap-2">
          {questions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentQuestion(idx)}
              className={`w-8 h-8 rounded-full text-xs font-medium transition-colors ${
                answers.some((a) => a.questionId === q.id)
                  ? 'bg-primary text-primary-foreground'
                  : idx === currentQuestion
                    ? 'bg-muted text-foreground'
                    : 'bg-input text-foreground/50'
              }`}
            >
              {idx + 1}
            </button>
          ))}
        </div>

        {isLastQuestion && allAnswered ? (
          <Button
            onClick={handleSubmit}
            disabled={isLoading}
            className="bg-primary hover:bg-primary/90 text-primary-foreground flex items-center gap-2"
          >
            Submit Assessment
          </Button>
        ) : (
          <Button
            onClick={handleNext}
            disabled={currentQuestion === questions.length - 1}
            className="bg-primary hover:bg-primary/90 text-primary-foreground flex items-center gap-2"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
