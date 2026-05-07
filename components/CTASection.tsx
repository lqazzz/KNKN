import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function CTASection() {
  return (
    <section className="py-20 px-4 bg-card border-t border-border">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">
            Ready to Transform Your Recruiting?
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Join 500+ companies already using RecruiterAI to hire better, faster, and smarter.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            asChild
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8"
          >
            <Link href="/sign-up">Start Your Free Trial</Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            asChild
            className="border-border hover:bg-muted text-foreground px-8"
          >
            <Link href="#contact">Schedule Demo</Link>
          </Button>
        </div>

        <p className="text-foreground/60 text-sm">
          No credit card required. 14 days of full access.
        </p>
      </div>
    </section>
  );
}
