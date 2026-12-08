import { ImageResponse } from 'next/og';
import { PERSON } from '@/data/portfolio';

export const OG_SIZE = {
  width: 1200,
  height: 630,
};

interface OgCardOptions {
  eyebrow: string;
  title: string;
  subtitle: string;
  tags: readonly string[];
  footerNote?: string;
}

export function renderOgCard({
  eyebrow,
  title,
  subtitle,
  tags,
  footerNote = `${PERSON.location.display} • vineet-krishna-gupta.vercel.app`,
}: OgCardOptions): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '56px 64px',
          background: 'linear-gradient(135deg, #030712 0%, #0f172a 55%, #1e1b4b 100%)',
          color: '#f9fafb',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '10px 20px',
              borderRadius: '999px',
              background: 'rgba(129, 140, 248, 0.14)',
              border: '1px solid rgba(129, 140, 248, 0.35)',
              color: '#a5b4fc',
              fontSize: 20,
              fontWeight: 600,
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 24,
              fontWeight: 700,
              color: '#c084fc',
            }}
          >
            Vineet.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: 58,
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: '-0.02em',
              color: '#ffffff',
            }}
          >
            {title}
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 26,
              lineHeight: 1.45,
              color: '#cbd5e1',
              maxWidth: '980px',
            }}
          >
            {subtitle}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(255, 255, 255, 0.12)',
            paddingTop: '24px',
          }}
        >
          <div
            style={{
              display: 'flex',
              gap: '12px',
              flexWrap: 'wrap',
            }}
          >
            {tags.slice(0, 5).map((tag) => (
              <div
                key={tag}
                style={{
                  display: 'flex',
                  padding: '8px 18px',
                  borderRadius: '999px',
                  background: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.14)',
                  color: '#e2e8f0',
                  fontSize: 18,
                  fontWeight: 600,
                }}
              >
                {tag}
              </div>
            ))}
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 18,
              color: '#94a3b8',
            }}
          >
            {footerNote}
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE }
  );
}
