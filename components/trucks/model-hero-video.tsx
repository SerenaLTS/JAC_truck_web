'use client';

import { useEffect, useRef, useState } from 'react';

const customer = 'customer-y5nzzjm4xyxhhg1m.cloudflarestream.com';
const videoId = 'bc3fbba3392796ebb48c4f35ae9a29b9';
const playerSdk = 'https://embed.cloudflarestream.com/embed/sdk.latest.js';
const thumbnail = '/images/models/model-hero-poster.webp';

type StreamPlayer = {
  paused?: boolean;
  muted: boolean;
  controls: boolean;
  play: () => Promise<void>;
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

  useEffect(() => {
    let cancelled = false;
    let player: StreamPlayer | undefined;
    const reveal = () => {
      if (!cancelled) setPlaying(true);
    };

    const connect = () => {
      if (cancelled || !iframeRef.current || !window.Stream) return;
      player = window.Stream(iframeRef.current);
      // Safari may report the first decoded frame before its `playing` event.
      // Reveal on any media-ready event so the poster cannot remain stuck.
      player.addEventListener('loadeddata', reveal);
      player.addEventListener('canplay', reveal);
      player.addEventListener('play', reveal);
      player.addEventListener('playing', reveal);
      if (player.paused === false) reveal();
      player.muted = true;
      void player.play().then(reveal).catch(() => {
        // Safari can block autoplay based on the user's media settings.
        // Show controls in that case so the poster is not a dead end.
        player!.controls = true;
        reveal();
      });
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
      script?.removeEventListener('load', connect);
      player?.removeEventListener?.('loadeddata', reveal);
      player?.removeEventListener?.('canplay', reveal);
      player?.removeEventListener?.('play', reveal);
      player?.removeEventListener?.('playing', reveal);
    };
  }, []);

  return (
    <section
      className={`truck-model-video${playing ? ' is-playing' : ''}`}
      aria-label="JAC N45EV and N65EV model video"
    >
      <img
        className="truck-model-video-poster"
        src={thumbnail}
        alt=""
        loading="eager"
        fetchPriority="high"
        aria-hidden="true"
      />
      <iframe
        ref={iframeRef}
        src={`https://${customer}/${videoId}/iframe?autoplay=true&muted=true&loop=true&controls=false&preload=auto`}
        loading="eager"
        allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
        title="Truck Model Page Banner"
        allowFullScreen
      />
    </section>
  );
}
