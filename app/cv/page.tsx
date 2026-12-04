import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Executive Bio',
  description: 'Download or view the executive biography of Dimas Prasetyo Tegar Asmoro — Chief Technology Officer at PadiUMKM and Doctoral Candidate in Informatics, with nearly two decades in software engineering.',
  alternates: {
    canonical: '/cv',
  },
};

export default function CVPage() {
  return (
    <main className="site-shell">
      <section className="section">
        <div className="section-intro">
          <p className="section-label">Executive Biography</p>
          <h1>Dimas Prasetyo Tegar Asmoro — Executive Biography &amp; Leadership Profile</h1>
          <p className="intro">You can download the executive biography as PDF or view it inline below.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
          <a className="button" href="/cv/dimas-prasetyo-cv.pdf" download>
            Download Executive Bio (PDF)
          </a>
          <a className="button button-secondary" href="/cv/dimas-prasetyo-cv.pdf" target="_blank" rel="noopener noreferrer">
            Open in new tab
          </a>
        </div>
        <iframe
          src="/cv/dimas-prasetyo-cv.pdf"
          title="Dimas Prasetyo Executive Bio"
          style={{ width: '100%', height: '80vh', border: '1px solid var(--color-border)', borderRadius: '12px' }}
        />
      </section>
    </main>
  );
}
