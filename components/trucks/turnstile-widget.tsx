'use client';

import { useEffect, useRef, useState } from 'react';

type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      action: string;
      theme: 'light';
      'response-field-name': string;
      'error-callback': () => void;
      'expired-callback': () => void;
    },
  ) => string;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
    turnstileScriptPromise?: Promise<void>;
  }
}

const SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY?.trim() ?? '';

function loadTurnstile(): Promise<void> {
  if (window.turnstile) return Promise.resolve();
  if (!window.turnstileScriptPromise) {
    window.turnstileScriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.defer = true;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Turnstile failed to load.'));
      document.head.appendChild(script);
    });
  }
  return window.turnstileScriptPromise;
}

export function TurnstileWidget({ resetKey, active = true }: { resetKey: number; active?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!SITE_KEY || !active || !containerRef.current) return;
    let cancelled = false;

    void loadTurnstile()
      .then(() => {
        if (cancelled || !containerRef.current || !window.turnstile) return;
        widgetIdRef.current = window.turnstile.render(containerRef.current, {
          sitekey: SITE_KEY,
          action: 'enquiry',
          theme: 'light',
          'response-field-name': 'turnstileToken',
          'error-callback': () => setError(true),
          'expired-callback': () => setError(false),
        });
      })
      .catch(() => setError(true));

    return () => {
      cancelled = true;
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [active, resetKey]);

  if (!SITE_KEY || !active) return null;

  return (
    <div className="truck-turnstile">
      <div ref={containerRef} />
      {error && (
        <p role="status">Security verification could not finish. Please try again.</p>
      )}
    </div>
  );
}
