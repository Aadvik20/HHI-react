
export default function ComingSoon() {
 
    return (
        <div className="cs-root">
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap');

        .cs-root {
          position: relative;
          min-height: 80vh;
          width: 100%;
          overflow: hidden;
          background:
            radial-gradient(circle at 15% 8%, rgba(37,99,235,0.06), transparent 40%),
            radial-gradient(circle at 88% 92%, rgba(37,99,235,0.05), transparent 40%),
            linear-gradient(180deg, #ffffff 0%, #f4f5f7 100%);
          font-family: 'Inter', sans-serif;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .cs-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(to right, rgba(15,23,42,0.045) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(15,23,42,0.045) 1px, transparent 1px);
          background-size: 56px 56px;
          mask-image: radial-gradient(ellipse 70% 60% at 50% 40%, black 40%, transparent 85%);
        }

        .cs-badge-row {
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 0 56px;
          z-index: 2;
        }

        .cs-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          font-weight: 700;
          font-size: 15px;
          color: #0f172a;
          letter-spacing: -0.01em;
        }

        .cs-logo-mark {
          width: 22px;
          height: 22px;
          border-radius: 6px;
          background: linear-gradient(135deg, #2563eb, #1e3a8a);
        }

        .cs-status {
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px;
          color: #64748b;
          padding: 6px 12px;
          border: 1px solid #e2e8f0;
          border-radius: 999px;
          background: #ffffff;
        }

        .cs-status-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #2563eb;
          animation: cs-pulse 1.8s ease-in-out infinite;
        }

        @keyframes cs-pulse {
          0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(37,99,235,0.4); }
          50% { opacity: 0.6; box-shadow: 0 0 0 5px rgba(37,99,235,0); }
        }

        .cs-content {
          position: relative;
          z-index: 2;
          max-width: 640px;
          width: 90%;
          text-align: center;
          padding: 48px 32px;
          animation: cs-fade-up 0.8s ease 0.15s both;
        }

        @keyframes cs-fade-up {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .cs-eyebrow {
          display: inline-block;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #2563eb;
          font-weight: 500;
          margin-bottom: 20px;
          padding: 5px 14px;
          border: 1px solid #dbe4fb;
          border-radius: 999px;
          background: #eef3ff;
        }

        .cs-headline {
          font-family: 'Inter', sans-serif;
          font-weight: 700;
          font-size: clamp(38px, 6.5vw, 60px);
          line-height: 1.08;
          letter-spacing: -0.02em;
          color: #0f172a;
          margin: 0 0 18px 0;
        }

        .cs-sub {
          font-size: 16px;
          line-height: 1.65;
          color: #64748b;
          max-width: 460px;
          margin: 0 auto 36px auto;
        }

        .cs-track {
          max-width: 420px;
          margin: 0 auto 40px auto;
        }

        .cs-track-bar {
          position: relative;
          height: 4px;
          border-radius: 999px;
          background: #e2e8f0;
          overflow: hidden;
        }

        .cs-track-fill {
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 72%;
          border-radius: 999px;
          background: linear-gradient(90deg, #2563eb, #1e3a8a);
          animation: cs-fill 1.4s cubic-bezier(0.19, 1, 0.22, 1) 0.4s both;
        }

        @keyframes cs-fill {
          from { width: 0%; }
          to { width: 72%; }
        }

        .cs-track-labels {
          display: flex;
          justify-content: space-between;
          margin-top: 8px;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px;
          color: #94a3b8;
        }

        .cs-form {
          display: flex;
          gap: 10px;
          max-width: 400px;
          margin: 0 auto;
        }

        .cs-input {
          flex: 1;
          padding: 13px 16px;
          border-radius: 8px;
          border: 1px solid #e2e8f0;
          background: #ffffff;
          color: #0f172a;
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          outline: none;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }

        .cs-input::placeholder {
          color: #94a3b8;
        }

        .cs-input:focus {
          border-color: #2563eb;
          box-shadow: 0 0 0 3px rgba(37,99,235,0.12);
        }

        .cs-btn {
          padding: 13px 24px;
          border-radius: 8px;
          border: none;
          background: #0f172a;
          color: #ffffff;
          font-family: 'Inter', sans-serif;
          font-weight: 600;
          font-size: 14px;
          cursor: pointer;
          transition: background 0.15s ease, transform 0.15s ease;
          white-space: nowrap;
        }

        .cs-btn:hover {
          background: #1e293b;
          transform: translateY(-1px);
        }

        .cs-btn:focus-visible,
        .cs-input:focus-visible {
          outline: 2px solid #2563eb;
          outline-offset: 2px;
        }

        .cs-note {
          margin-top: 18px;
          font-size: 13px;
          color: #94a3b8;
        }

        .cs-success {
          margin-top: 6px;
          font-size: 14px;
          color: #1e3a8a;
          font-weight: 500;
        }

        @media (max-width: 480px) {
          .cs-badge-row {
            padding: 0 20px;
            top: 24px;
          }
          .cs-form {
            flex-direction: column;
          }
          .cs-btn {
            width: 100%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .cs-content, .cs-status-dot, .cs-track-fill {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
          .cs-track-fill {
            width: 72% !important;
          }
        }
      `}</style>

            <div className="cs-grid" />



            <div className="cs-content">
                <div className="cs-eyebrow">
                    <span className="">Coming Soon</span>
                </div>
                <div className="cs-badge-row">
                    <div className="cs-status">
                        <span className="cs-status-dot" />
                        In development
                    </div>
                </div>
                <h1 className="cs-headline">We're building something new.</h1>
                <p className="cs-sub">
                    Our team is putting the finishing touches on the next version. Leave your
                    email and we'll let you know the moment it's live.
                </p>
            </div>
        </div>
    );
}
