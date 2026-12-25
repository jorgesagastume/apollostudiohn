import React from 'react';
import { PortfolioProject } from '../data/portfolioData';

interface PortfolioSlideArtProps {
  project: PortfolioProject;
  isActive: boolean;
  compact?: boolean;
}

export const PortfolioSlideArt: React.FC<PortfolioSlideArtProps> = ({
  project,
}) => {
  switch (project.id) {
    case 'steel-home':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#131210] select-none">
          <img
            src={`${import.meta.env.BASE_URL}assets/steel-home-desktop.jpg`}
            alt="Vista previa desktop de Steel Home Honduras"
            draggable={false}
            className="pointer-events-none h-full w-full object-cover object-top"
          />
        </div>
      );

    case 'franco-ligue':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#040814] select-none">
          <img
            src={`${import.meta.env.BASE_URL}assets/franco-ligue-desktop.jpg`}
            alt="Vista previa desktop de UEFA Franco Ligue"
            draggable={false}
            className="pointer-events-none h-full w-full object-cover object-top"
          />
        </div>
      );

    /* APPLE.COM — AirPods Pro 3 */
    case 'apple-web':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#080809] select-none flex items-center justify-center">
          <img
            src={`${import.meta.env.BASE_URL}assets/apple-desktop.png`}
            alt="AirPods Pro 3 en Apple"
            draggable={false}
            className="pointer-events-none h-full w-full object-cover object-center transform-gpu [image-rendering:-webkit-optimize-contrast]"
          />
        </div>
      );

    /* PORSCHE.COM — Porsche 911 GT3 */
    case 'porsche-web':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#080809] select-none flex items-center justify-center">
          <img
            src={`${import.meta.env.BASE_URL}assets/porsche-desktop.png`}
            alt="Porsche 911 GT3"
            draggable={false}
            className="pointer-events-none h-full w-full object-cover object-center transform-gpu [image-rendering:-webkit-optimize-contrast]"
          />
        </div>
      );

    /* ROLEX.COM — Rolex */
    case 'rolex-web':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#080809] select-none flex items-center justify-center">
          <img
            src={`${import.meta.env.BASE_URL}assets/rolex-desktop.png`}
            alt="Rolex"
            draggable={false}
            className="pointer-events-none h-full w-full object-cover object-center transform-gpu [image-rendering:-webkit-optimize-contrast]"
          />
        </div>
      );

    /* SPOTIFY.COM — Captura real del reproductor web oficial de Spotify */
    case 'spotify-web':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#121212] select-none">
          <img
            src={`${import.meta.env.BASE_URL}assets/spotify-desktop.png`}
            alt="Captura real de escritorio de la aplicación web oficial de Spotify (open.spotify.com)"
            draggable={false}
            className="pointer-events-none h-full w-full object-cover object-top"
          />
        </div>
      );

    default:
      return null;
  }
};
