'use client';

import { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';

const customer = 'customer-y5nzzjm4xyxhhg1m.cloudflarestream.com';
const videoId = 'bc3fbba3392796ebb48c4f35ae9a29b9';
const playerSdk = 'https://embed.cloudflarestream.com/embed/sdk.latest.js';
const thumbnail = '/images/models/model-hero-poster.webp';

type StreamPlayer = {
  currentTime: number;
  muted: boolean;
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
  const playerRef = useRef<StreamPlayer>(null);
  const [playing, setPlaying] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let player: StreamPlayer | undefined;
    let playbackStarted = false;
    let revealFrame = 0;
    const reveal = () => {
      if (cancelled || revealFrame) return;
      // Let Safari composite the first playing frame before fading the poster.
      revealFrame = window.requestAnimationFrame(() => {
        revealFrame = window.requestAnimationFrame(() => {
          if (!cancelled) {
            setPlaying(true);
            setAutoplayBlocked(false);
          }
        });
      });
    };
    const handlePlaying = () => {
      playbackStarted = true;
      if (player && player.currentTime >= 0.25) reveal();
    };
    const handleTimeUpdate = () => {
      if (playbackStarted && player && player.currentTime >= 0.25) reveal();
    };

    const connect = () => {
      if (cancelled || !iframeRef.current || !window.Stream) return;
      player = window.Stream(iframeRef.current);
      playerRef.current = player;
      player.addEventListener('playing', handlePlaying);
      player.addEventListener('timeupdate', handleTimeUpdate);
      player.muted = true;
      void player.play().catch(() => {
        // Keep the local poster visible until the user starts playback.
        if (!cancelled) setAutoplayBlocked(true);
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
      if (revealFrame) window.cancelAnimationFrame(revealFrame);
      script?.removeEventListener('load', connect);
      player?.removeEventListener?.('playing', handlePlaying);
      player?.removeEventListener?.('timeupdate', handleTimeUpdate);
      playerRef.current = null;
    };
  }, []);

  const startPlayback = () => {
    const player = playerRef.current;
    if (!player) return;
    player.muted = true;
    setAutoplayBlocked(false);
    void player.play().catch(() => setAutoplayBlocked(true));
  };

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
      {autoplayBlocked && !playing && (
        <button
          className="truck-model-video-play"
          type="button"
          aria-label="Play JAC N45EV and N65EV video"
          onClick={startPlayback}
        >
          <Play size={32} fill="currentColor" aria-hidden="true" />
        </button>
      )}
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
