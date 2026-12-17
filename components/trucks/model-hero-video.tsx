'use client';

import { useEffect, useRef, useState } from 'react';

const customer = 'customer-y5nzzjm4xyxhhg1m.cloudflarestream.com';
const videoId = 'bc3fbba3392796ebb48c4f35ae9a29b9';
const playerSdk = 'https://embed.cloudflarestream.com/embed/sdk.latest.js';
const thumbnail = `https://${customer}/${videoId}/thumbnails/thumbnail.jpg?time=0s&height=1080`;

type StreamPlayer = {
  paused?: boolean;
  addEventListener: (event: string, callback: () => void) => void;
  removeEventListener?: (event: string, callback: () => void) => void;
};

declare global {
  interface Window {
    Stream?: (iframe: HTMLIFrameElement) => StreamPlayer;
  }
}

export function ModelHeroVideo() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [playing, setPlaying] = useState(false);
  const [delayElapsed, setDelayElapsed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let player: StreamPlayer | undefined;
    const delay = window.setTimeout(() => setDelayElapsed(true), 3000);
    const reveal = () => {
      if (!cancelled) setPlaying(true);
    };

    const connect = () => {
      if (cancelled || !iframeRef.current || !window.Stream) return;
      player = window.Stream(iframeRef.current);
      player.addEventListener('playing', reveal);
      if (player.paused === false) reveal();
    };

    let script = document.querySelector<HTMLScriptElement>(
      'script[data-cloudflare-stream-sdk]',
    );
    if (!window.Stream) {
      if (!script) {
        script = document.createElement('script');
        script.src = playerSdk;
        script.async = true;
        script.dataset.cloudflareStreamSdk = 'true';
        document.head.appendChild(script);
      }
      script.addEventListener('load', connect);
    } else {
      connect();
    }

    return () => {
      cancelled = true;
      window.clearTimeout(delay);
      script?.removeEventListener('load', connect);
      player?.removeEventListener?.('playing', reveal);
    };
  }, []);

  return (
    <section
      className={`truck-model-video${playing && delayElapsed ? ' is-playing' : ''}`}
      aria-label="JAC N45EV and N65EV model video"
    >
      <img
        className="truck-model-video-poster"
        src={thumbnail}
        alt=""
        fetchPriority="high"
        aria-hidden="true"
      />
      <iframe
        ref={iframeRef}
        src={`https://${customer}/${videoId}/iframe?autoplay=true&muted=true&loop=true&controls=false&poster=${encodeURIComponent(thumbnail)}`}
        loading="eager"
        allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
        title="Truck Model Page Banner"
        allowFullScreen
      />
    </section>
  );
}
