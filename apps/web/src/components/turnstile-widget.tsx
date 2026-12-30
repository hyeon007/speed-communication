'use client';

import { useEffect, useRef, useState } from 'react';

// Public site key, inlined at build time. When unset the widget renders nothing and
// forms don't wait for a token (the server skips verification without a secret too).
export const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ?? '';

const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

type TurnstileApi = {
  render(
    container: HTMLElement,
    options: {
      sitekey: string;
      language?: string;
      theme?: 'light' | 'dark' | 'auto';
      callback: (token: string) => void;
      'expired-callback': () => void;
      'error-callback': () => void;
    },
  ): string;
  reset(widgetId: string): void;
  remove(widgetId: string): void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

let scriptPromise: Promise<TurnstileApi> | null = null;

function loadTurnstile(): Promise<TurnstileApi> {
  if (window.turnstile) {
    return Promise.resolve(window.turnstile);
  }
  scriptPromise ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = SCRIPT_SRC;
    script.async = true;
    script.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error('Turnstile missing')));
    script.onerror = () => {
      scriptPromise = null;
      reject(new Error('Failed to load Turnstile'));
    };
    document.head.appendChild(script);
  });
  return scriptPromise;
}

type TurnstileWidgetProps = {
  onTokenChange: (token: string | null) => void;
  // Bump after each submission: tokens are single-use, so the widget must issue a new one.
  resetKey: number;
  className?: string;
};

export function TurnstileWidget({ onTokenChange, resetKey, className }: TurnstileWidgetProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<string | null>(null);
  const [hasFailed, setHasFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const onTokenChangeRef = useRef(onTokenChange);

  useEffect(() => {
    onTokenChangeRef.current = onTokenChange;
  }, [onTokenChange]);

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || !containerRef.current) {
      return;
    }
    const container = containerRef.current;
    let cancelled = false;

    loadTurnstile()
      .then((turnstile) => {
        if (cancelled) {
          return;
        }
        widgetIdRef.current = turnstile.render(container, {
          sitekey: TURNSTILE_SITE_KEY,
          language: 'ko',
          theme: 'light',
          callback: (token) => {
            setHasFailed(false);
            onTokenChangeRef.current(token);
          },
          'expired-callback': () => onTokenChangeRef.current(null),
          'error-callback': () => {
            setHasFailed(true);
            onTokenChangeRef.current(null);
          },
        });
      })
      .catch(() => {
        if (!cancelled) {
          setHasFailed(true);
          onTokenChangeRef.current(null);
        }
      });

    return () => {
      cancelled = true;
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current);
      }
      widgetIdRef.current = null;
    };
  }, [attempt]);

  useEffect(() => {
    if (resetKey > 0 && widgetIdRef.current && window.turnstile) {
      onTokenChangeRef.current(null);
      window.turnstile.reset(widgetIdRef.current);
    }
  }, [resetKey]);

  if (!TURNSTILE_SITE_KEY) {
    return null;
  }
  return (
    <div className={className}>
      <div ref={containerRef} />
      {hasFailed ? (
        <p role="alert" className="mt-2 text-sm leading-5 text-rose-700">
          자동 입력 방지 확인을 불러오지 못했습니다. 인터넷 연결이나 광고 차단 설정을 확인해주세요.{' '}
          <button
            type="button"
            onClick={() => {
              setHasFailed(false);
              setAttempt((count) => count + 1);
            }}
            className="underline underline-offset-2"
          >
            다시 불러오기
          </button>
        </p>
      ) : null}
    </div>
  );
}
