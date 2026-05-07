'use client';

import { CheckCircle2, AlertCircle, TrendingUp } from 'lucide-react';
import { ScreeningResult } from '@/lib/dashboard-types';

interface ScreeningResultCardProps {
  result: ScreeningResult;
}

export function ScreeningResultCard({ result }: ScreeningResultCardProps) {
  const getVerdictColor = (verdict: string) => {
    switch (verdict) {
      case 'pass':
        return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'fail':
        return 'bg-red-500/10 text-red-500 border-red-500/20';
      case 'review':
        return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
      default:
        return 'bg-muted';
    }
  };

  return (
    <div className="space-y-6">
      {/* Overall Score */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-foreground/70 text-sm">Overall Score</p>
              <p className="text-4xl font-bold text-primary mt-2">{result.overallScore}%</p>
            </div>
            <div className={`px-3 py-1 rounded-full text-sm font-medium border ${getVerdictColor(result.verdict)}`}>
              {result.verdict.charAt(0).toUpperCase() + result.verdict.slice(1)}
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-foreground font-medium mb-4">Score Breakdown</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-foreground/70">Technical</span>
              <span className="text-sm font-medium text-primary">{result.technicalScore}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-foreground/70">Culture Fit</span>
              <span className="text-sm font-medium text-accent">{result.cultureFitScore}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-foreground/70">Communication</span>
              <span className="text-sm font-medium text-primary/80">{result.communicationScore}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Explanation */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-foreground font-medium mb-3 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary" />
          AI Analysis
        </h3>
        <p className="text-foreground/80 leading-relaxed">{result.explanation}</p>
      </div>

      {/* Strengths & Weaknesses */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-foreground font-medium mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-green-500" />
            Strengths
          </h3>
          <ul className="space-y-2">
            {result.strengths.map((strength, idx) => (
              <li key={idx} className="text-sm text-foreground/80 flex items-start gap-2">
                <span className="text-green-500 mt-1">+</span>
                {strength}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-foreground font-medium mb-4 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-yellow-500" />
            Areas to Improve
          </h3>
          <ul className="space-y-2">
            {result.weaknesses.map((weakness, idx) => (
              <li key={idx} className="text-sm text-foreground/80 flex items-start gap-2">
                <span className="text-yellow-500 mt-1">-</span>
                {weakness}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Recommendations */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-foreground font-medium mb-4">Next Steps</h3>
        <ol className="space-y-3">
          {result.recommendations.map((rec, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/20 text-primary text-sm font-medium flex-shrink-0">
                {idx + 1}
              </span>
              <span className="text-sm text-foreground/80 pt-0.5">{rec}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
