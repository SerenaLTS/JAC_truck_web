import { ImageIcon } from 'lucide-react';

export function PhotoPlaceholder({ title, suggestion, ratio = '4:3' }: {
  title: string;
  suggestion: string;
  ratio?: '4:3' | '3:2' | '21:9';
}) {
  return (
    <figure className="truck-photo-placeholder">
      <div className="truck-photo-frame" style={{ aspectRatio: ratio.replace(':', '/') }}>
        <span className="truck-photo-label">PHOTOGRAPHY / TO COME</span>
        <div className="truck-photo-center">
          <ImageIcon size={32} strokeWidth={1} aria-hidden="true" />
          <span>{title}</span>
        </div>
        <span className="truck-photo-ratio">{ratio} · Landscape</span>
      </div>
      <figcaption>{suggestion}</figcaption>
    </figure>
  );
}
