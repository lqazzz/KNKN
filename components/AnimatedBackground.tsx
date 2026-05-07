'use client';

export function AnimatedBackground() {
  return (
    <>
      {/* Animated Grid Background */}
      <div className="fixed inset-0 -z-20 overflow-hidden">
        {/* Moving Grid */}
        <div className="absolute inset-0">
          <svg
            className="w-full h-full"
            style={{
              backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
                                linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)`,
              backgroundSize: '60px 60px',
              animation: 'slideBackground 20s linear infinite',
            }}
            xmlns="http://www.w3.org/2000/svg"
          />
        </div>

        {/* Animated Gradient Orbs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-primary/20 to-transparent rounded-full blur-3xl animate-pulse" 
             style={{ animation: 'float 8s ease-in-out infinite' }} />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-accent/15 to-transparent rounded-full blur-3xl animate-pulse" 
             style={{ animation: 'float 10s ease-in-out infinite 1s' }} />
        <div className="absolute top-1/2 right-0 w-80 h-80 bg-gradient-to-l from-primary/10 to-transparent rounded-full blur-3xl animate-pulse" 
             style={{ animation: 'float 12s ease-in-out infinite 2s' }} />

        {/* Radial Gradient Overlay */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-background/50 to-background pointer-events-none" />
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes slideBackground {
          0% {
            background-position: 0 0;
          }
          100% {
            background-position: 60px 60px;
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translate(0, 0);
            opacity: 0.5;
          }
          25% {
            transform: translate(30px, -30px);
            opacity: 0.6;
          }
          50% {
            transform: translate(60px, 0);
            opacity: 0.5;
          }
          75% {
            transform: translate(30px, 30px);
            opacity: 0.6;
          }
        }

        @keyframes shimmer {
          0%, 100% {
            opacity: 0.3;
          }
          50% {
            opacity: 0.8;
          }
        }

        .bg-radial-gradient {
          background: radial-gradient(ellipse at center, var(--tw-gradient-stops));
        }
      `}</style>
    </>
  );
}
