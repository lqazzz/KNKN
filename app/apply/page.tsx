'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { CVUploadForm } from '@/components/CVUploadForm';
import { ProgressBar } from '@/components/ProgressBar';

export default function ApplyPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleUpload = async (file: File, name: string, email: string, position: string) => {
    setIsLoading(true);
    // Simulate upload delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Store candidate data in session
    const candidateData = {
      name,
      email,
      position,
      fileName: file.name,
    };
    sessionStorage.setItem('candidateData', JSON.stringify(candidateData));

    // Redirect to screening result
    router.push('/apply/screening-result');
  };

  return (
    <>
      <Navigation />
      <main className="min-h-screen pt-20 pb-20">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">Apply Now</h1>
            <p className="text-foreground/70 text-lg">
              Submit your CV and start your journey with us. Our AI will evaluate your qualifications and get back to you within minutes.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            <div className="lg:col-span-2">
              <div className="bg-card border border-border rounded-lg p-8">
                <CVUploadForm onUpload={handleUpload} isLoading={isLoading} />
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-foreground font-medium mb-4">What to Expect</h3>
                <ul className="space-y-3 text-sm text-foreground/80">
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">1</span>
                    <span>Upload your CV</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">2</span>
                    <span>AI Screening (2-3 min)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">3</span>
                    <span>Assessment Test (10-15 min)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">4</span>
                    <span>Interview Scheduling</span>
                  </li>
                </ul>
              </div>

              <div className="bg-primary/10 border border-primary/20 rounded-lg p-6">
                <h3 className="text-foreground font-medium mb-2">Pro Tip</h3>
                <p className="text-sm text-foreground/80">
                  Make sure your CV includes specific achievements and metrics. Our AI looks for concrete results!
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
