'use client'

import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />

      <main className="flex-1">
        {/* Hero */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Transforming Recruitment with
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                {' '}
                Intelligent AI
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mb-8">
              RecruiterAI is a modern recruitment platform powered by artificial intelligence,
              designed to help HR teams and recruiters make smarter hiring decisions faster.
            </p>
          </div>
        </section>

        {/* Mission */}
        <section className="py-16 px-4 bg-card border-y border-border">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="text-4xl font-bold text-primary mb-3">80%</div>
                <p className="text-muted-foreground">
                  Reduction in time spent on CV screening
                </p>
              </div>
              <div>
                <div className="text-4xl font-bold text-accent mb-3">92%</div>
                <p className="text-muted-foreground">
                  Accuracy in candidate matching
                </p>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-3">10K+</div>
                <p className="text-muted-foreground">
                  Candidates evaluated monthly
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Story */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-8">Our Story</h2>
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                RecruiterAI was born from a simple observation: recruitment teams spend countless
                hours manually reviewing CVs, only to make decisions based on limited information.
                This inefficiency cost companies money, time, and often, the best candidates.
              </p>
              <p>
                Our founding team of AI researchers, HR professionals, and software engineers came
                together with a mission to change this. We built RecruiterAI to leverage the latest
                advances in artificial intelligence and natural language processing to make
                recruitment faster, more accurate, and more human-centric.
              </p>
              <p>
                Today, RecruiterAI helps hundreds of companies across industries streamline their
                recruitment process, reduce bias, and find the right candidates faster. We&apos;re
                committed to building the future of recruitment technology.
              </p>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 px-4 bg-secondary/5">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-12">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-card border border-border rounded-lg p-8">
                <h3 className="text-lg font-bold text-foreground mb-3">Accuracy & Fairness</h3>
                <p className="text-muted-foreground">
                  We believe in providing unbiased, accurate evaluations that help find the best
                  candidates regardless of background.
                </p>
              </div>
              <div className="bg-card border border-border rounded-lg p-8">
                <h3 className="text-lg font-bold text-foreground mb-3">Efficiency</h3>
                <p className="text-muted-foreground">
                  Time is precious. Our platform reduces recruitment cycle time so your team can
                  focus on what matters.
                </p>
              </div>
              <div className="bg-card border border-border rounded-lg p-8">
                <h3 className="text-lg font-bold text-foreground mb-3">Innovation</h3>
                <p className="text-muted-foreground">
                  We continuously improve our AI models to stay ahead of the curve and deliver
                  cutting-edge solutions.
                </p>
              </div>
              <div className="bg-card border border-border rounded-lg p-8">
                <h3 className="text-lg font-bold text-foreground mb-3">Transparency</h3>
                <p className="text-muted-foreground">
                  You understand how our AI makes decisions. We explain our reasoning and provide
                  actionable insights.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-foreground mb-6">Ready to revolutionize your hiring?</h2>
            <p className="text-muted-foreground mb-8">
              Join hundreds of companies using RecruiterAI to build better teams, faster.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-primary hover:bg-primary/90">
                <Link href="/demo">Try Free Demo</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/pricing">View Pricing</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
