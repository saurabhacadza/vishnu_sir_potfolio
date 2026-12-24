"use client";

import Link from "next/link";

const DOST_LOGIN_URL = "https://www.acadza.com/login?ref=vidyabhumi";

export default function DostClient() {
  return (
    <section className="dost-page" aria-labelledby="dost-heading">
      <div className="dost-page__header">
        <div>
          <h1 id="dost-heading">DOST student portal</h1>
          <p>Sign in through the DOST portal to access your learning resources.</p>
        </div>
        <div className="dost-page__actions">
          <a href={DOST_LOGIN_URL} target="_blank" rel="noopener noreferrer">
            Open DOST login
          </a>
          <Link href="/">Back to Vidyabhumi</Link>
        </div>
      </div>
      <style jsx>{`
        .dost-page {
          min-height: 100dvh;
          padding: clamp(24px, 4vw, 48px);
          color: var(--text-primary, #14233f);
          background: var(--background, #f7f9fc);
        }
        .dost-page__header {
          max-width: 760px;
          margin: clamp(48px, 12vh, 120px) auto 0;
          display: flex;
          flex-direction: column;
          align-items: start;
          gap: 28px;
        }
        h1 {
          margin: 0 0 8px;
          font-size: clamp(1.75rem, 3vw, 2.5rem);
          line-height: 1.2;
        }
        p { margin: 0; line-height: 1.5; }
        .dost-page__actions { display: flex; gap: 12px; flex-wrap: wrap; }
        .dost-page__actions a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 44px;
          padding: 10px 16px;
          border: 1px solid currentColor;
          border-radius: 10px;
          color: inherit;
          text-decoration: none;
          font-weight: 700;
        }
        .dost-page__actions a:focus-visible {
          outline: 3px solid #f2b84b;
          outline-offset: 3px;
        }
        :global(html[data-theme="dark"]) .dost-page {
          color: #eef2fa;
          background: #0d1b33;
        }
      `}</style>
    </section>
  );
}
