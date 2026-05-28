'use client';

import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';

const rawTargetUrl = process.env.NEXT_PUBLIC_TARGET_URL ?? '';

function getValidTargetUrl(value: string): string | null {
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') {
      return null;
    }
    return url.toString();
  } catch {
    return null;
  }
}

export default function Home() {
  const targetUrl = getValidTargetUrl(rawTargetUrl);
  const [showManualButton, setShowManualButton] = useState(false);

  useEffect(() => {
    const manualTimer = window.setTimeout(() => {
      setShowManualButton(true);
    }, 3000);

    const redirectTimer = window.setTimeout(() => {
      if (targetUrl) {
        window.location.replace(targetUrl);
      }
    }, 100);

    return () => {
      window.clearTimeout(manualTimer);
      window.clearTimeout(redirectTimer);
    };
  }, [targetUrl]);

  return (
    <main style={styles.page}>
      <section style={styles.panel} aria-live="polite">
        <div style={styles.mark} aria-hidden="true" />
        <h1 style={styles.title}>正在跳转中...</h1>
        <p style={styles.description}>
          {targetUrl
            ? '正在打开当前 Quick Tunnel 地址，请稍等。'
            : '未配置有效的 NEXT_PUBLIC_TARGET_URL，请在 Vercel 环境变量中填写目标地址。'}
        </p>

        {showManualButton && targetUrl ? (
          <a href={targetUrl} style={styles.button} rel="noreferrer">
            手动打开
          </a>
        ) : null}

        {!targetUrl ? (
          <code style={styles.code}>NEXT_PUBLIC_TARGET_URL=https://xxx.trycloudflare.com</code>
        ) : null}
      </section>
    </main>
  );
}

const styles: Record<string, CSSProperties> = {
  page: {
    minHeight: '100dvh',
    display: 'grid',
    placeItems: 'center',
    padding: 24,
  },
  panel: {
    width: 'min(100%, 440px)',
    border: '1px solid rgba(17, 24, 39, 0.08)',
    borderRadius: 16,
    background: 'rgba(255, 255, 255, 0.9)',
    boxShadow: '0 24px 80px rgba(15, 23, 42, 0.12)',
    padding: 28,
    textAlign: 'center',
  },
  mark: {
    width: 44,
    height: 44,
    margin: '0 auto 18px',
    borderRadius: 12,
    background: 'linear-gradient(135deg, #2563eb, #06b6d4)',
  },
  title: {
    margin: 0,
    fontSize: 26,
    lineHeight: 1.2,
    letterSpacing: 0,
  },
  description: {
    margin: '12px 0 0',
    color: '#4b5563',
    fontSize: 15,
    lineHeight: 1.7,
  },
  button: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
    marginTop: 22,
    padding: '0 18px',
    borderRadius: 10,
    background: '#2563eb',
    color: '#ffffff',
    textDecoration: 'none',
    fontSize: 15,
    fontWeight: 700,
  },
  code: {
    display: 'block',
    marginTop: 18,
    padding: 12,
    borderRadius: 10,
    background: '#f3f4f6',
    color: '#374151',
    fontSize: 12,
    overflowWrap: 'anywhere',
  },
};
