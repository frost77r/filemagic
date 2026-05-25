import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'FileMagic - Free Browser-Based File Tools';
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(to bottom right, #ffffff, #f0fdf4)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'sans-serif',
          borderTop: '20px solid #2563eb',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '40px' }}>
          <svg width="90" height="90" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
            <polyline points="14 2 14 8 20 8" />
            <path d="m9 15 2 2 4-4" />
          </svg>
          <h1 style={{ fontSize: '90px', fontWeight: '800', color: '#111827', margin: 0, letterSpacing: '-0.03em' }}>
            File<span style={{ color: '#2563eb' }}>Magic</span>
          </h1>
        </div>
        
        <p style={{ fontSize: '42px', color: '#1f2937', margin: '0 0 24px 0', textAlign: 'center', fontWeight: '700' }}>
          Free, Fast & Secure Local File Tools
        </p>
        <p style={{ fontSize: '32px', color: '#4b5563', margin: 0, textAlign: 'center', maxWidth: '900px', lineHeight: 1.5 }}>
          Convert, compress, and process PDF, Image, and Data files directly in your browser. No uploads required.
        </p>
      </div>
    ),
    {
      ...size,
    }
  );
}
