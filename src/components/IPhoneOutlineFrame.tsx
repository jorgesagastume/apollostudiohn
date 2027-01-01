import React from 'react';

interface IPhoneOutlineFrameProps {
  isLight?: boolean;
  className?: string;
  screenClassName?: string;
  aspectClass?: string;
  children: React.ReactNode;
}

/**
 * Pure minimalist outlined iPhone border framing mobile site previews
 * (no Dynamic Island, side hardware buttons, or indicator bars).
 */
export const IPhoneOutlineFrame: React.FC<IPhoneOutlineFrameProps> = ({
  isLight = false,
  className = '',
  screenClassName = '',
  aspectClass = 'aspect-[393/852]',
  children,
}) => {
  const strokeColor = isLight ? 'border-zinc-900/75' : 'border-white/65';

  return (
    <div
      className={`relative mx-auto flex flex-col ${aspectClass} rounded-[38px] border-[1.5px] p-[6px] select-none ${strokeColor} ${
        isLight
          ? 'bg-transparent shadow-[0_18px_42px_rgba(9,9,11,0.08)]'
          : 'bg-transparent shadow-[0_18px_48px_rgba(0,0,0,0.45)]'
      } ${className}`}
    >
      {/* Inner screen filling the entire outline */}
      <div
        className={`relative h-full w-full overflow-hidden rounded-[32px] border ${
          isLight ? 'border-zinc-900/15 bg-white' : 'border-white/15 bg-[#040814]'
        } ${screenClassName}`}
      >
        {children}
      </div>
    </div>
  );
};
