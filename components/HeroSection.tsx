import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 pt-20 pb-12 relative overflow-hidden">
      {/* Background gradient effect */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 right-1/3 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-30 animate-pulse" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl opacity-30 animate-pulse" />
      </div>

      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-bold text-balance">
            <span className="text-foreground">Find the Right </span>
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Talent Instantly
            </span>
          </h1>
          <p className="text-lg md:text-xl text-foreground/70 text-balance max-w-2xl mx-auto">
            AI-powered recruitment platform that analyzes candidates, screens CVs, and ranks talent automatically. Reduce hiring time by 80% and find top performers in minutes.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Button
            size="lg"
            asChild
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8"
          >
            <Link href="/sign-up">Start Free Trial</Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            asChild
            className="border-border hover:bg-muted text-foreground px-8"
          >
            <Link href="#demo">Watch Demo</Link>
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 md:gap-8 pt-12">
          <div className="space-y-1">
            <p className="text-2xl md:text-3xl font-bold text-primary">80%</p>
            <p className="text-foreground/60 text-sm md:text-base">Time Saved</p>
          </div>
          <div className="space-y-1">
            <p className="text-2xl md:text-3xl font-bold text-accent">10K+</p>
            <p className="text-foreground/60 text-sm md:text-base">Jobs Filled</p>
          </div>
          <div className="space-y-1">
            <p className="text-2xl md:text-3xl font-bold text-primary">500+</p>
            <p className="text-foreground/60 text-sm md:text-base">Companies</p>
          </div>
        </div>
      </div>
    </section>
  );
}
