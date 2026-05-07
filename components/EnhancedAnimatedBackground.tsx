'use client';

export function EnhancedAnimatedBackground() {
  return (
    <>
      <style>{`
        @keyframes slideGrid {
          from { background-position: 0 0; }
          to { background-position: 80px 80px; }
        }
        @keyframes float1 {
          0%, 100% { transform: translate(0, 0); opacity: 0.6; }
          25% { transform: translate(40px, -50px); opacity: 0.8; }
          50% { transform: translate(80px, -20px); opacity: 0.6; }
          75% { transform: translate(40px, 40px); opacity: 0.7; }
        }
        @keyframes float2 {
          0%, 100% { transform: translate(0, 0); opacity: 0.5; }
          33% { transform: translate(-60px, -40px); opacity: 0.7; }
          66% { transform: translate(-30px, 50px); opacity: 0.6; }
        }
        @keyframes float3 {
          0%, 100% { transform: translate(0, 0); opacity: 0.6; }
          50% { transform: translate(-50px, 50px); opacity: 0.8; }
        }
        @keyframes pulse-blob {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.9; transform: scale(1.2); }
        }
      `}</style>
      
      <div className="fixed inset-0 -z-20 overflow-hidden bg-background">
        {/* Animated Grid Pattern - More Visible */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(59, 130, 246, 0.15) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59, 130, 246, 0.15) 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px',
            animation: 'slideGrid 30s linear infinite',
            opacity: 0.3,
          }}
        />

        {/* Floating Blob 1 - Blue - More Visible */}
        <div
          className="absolute -top-1/4 -left-1/3 w-96 h-96 rounded-full blur-3xl pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.4) 0%, transparent 70%)',
            animation: 'float1 20s ease-in-out infinite',
          }}
        />

        {/* Floating Blob 2 - Purple - More Visible */}
        <div
          className="absolute top-1/2 -right-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(139, 92, 246, 0.35) 0%, transparent 70%)',
            animation: 'float2 22s ease-in-out infinite',
          }}
        />

        {/* Floating Blob 3 - Blue - More Visible */}
        <div
          className="absolute -bottom-1/3 left-1/3 w-80 h-80 rounded-full blur-3xl pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, transparent 70%)',
            animation: 'float3 25s ease-in-out infinite 2s',
          }}
        />

        {/* Pulsing Accent Orb - More Visible */}
        <div
          className="absolute top-1/3 right-1/3 w-48 h-48 rounded-full blur-2xl pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(139, 92, 246, 0.5) 0%, transparent 70%)',
            animation: 'pulse-blob 4s ease-in-out infinite',
          }}
        />

        {/* Subtle Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/10 to-background pointer-events-none" />
      </div>
    </>
  );
}
