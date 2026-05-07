'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { ProgressBar } from '@/components/ProgressBar';
import { ScreeningResultCard } from '@/components/ScreeningResultCard';
import { getRandomScreeningResult } from '@/lib/dashboard-mock-data';

export default function ScreeningResultPage() {
  const router = useRouter();
  const result = getRandomScreeningResult();

  const handleContinue = () => {
    router.push('/apply/assessment');
  };

  return (
    <>
      <Navigation />
      <main className="min-h-screen pt-20 pb-20">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <ProgressBar
            current={25}
            stages={[
              { label: 'Upload CV', value: 0 },
              { label: 'Screening', value: 25 },
              { label: 'Assessment', value: 50 },
              { label: 'Results', value: 75 },
            ]}
          />

          <div className="my-12">
            <h1 className="text-3xl font-bold text-foreground mb-2">Screening Results</h1>
            <p className="text-foreground/70">
              Our AI has reviewed your CV. Here&apos;s what we found:
            </p>
          </div>

          <ScreeningResultCard result={result} />

          <div className="mt-12 flex justify-between">
            <Button variant="outline" onClick={() => router.back()}>
              Back
            </Button>
            <Button
              onClick={handleContinue}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Continue to Assessment
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
