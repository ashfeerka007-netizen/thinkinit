import React from 'react';

export type BrandLogoVariant =
  | 'horizontal-colour'
  | 'horizontal-reversed'
  | 'horizontal-black'
  | 'horizontal-white'
  | 'stacked-colour'
  | 'stacked-reversed'
  | 'stacked-black'
  | 'stacked-white'
  | 'symbol-colour'
  | 'symbol-reversed'
  | 'symbol-black'
  | 'symbol-white';

interface BrandLogoProps {
  variant?: BrandLogoVariant;
  alt?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

const LOGO_DIMENSIONS: Record<'horizontal' | 'stacked' | 'symbol', { width: number; height: number }> = {
  horizontal: { width: 1700, height: 419 },
  stacked: { width: 880, height: 690 },
  symbol: { width: 419, height: 419 },
};

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'horizontal-colour',
  alt = 'ThinkinIT',
  className = '',
  loading = 'eager',
}) => {
  const family = variant.startsWith('horizontal')
    ? 'horizontal'
    : variant.startsWith('stacked')
      ? 'stacked'
      : 'symbol';

  const { width, height } = LOGO_DIMENSIONS[family];

  return (
    <img
      src={`/images/brand/logos/${variant}.svg`}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding="async"
      className={`block shrink-0 select-none ${className}`.trim()}
    />
  );
};

export default BrandLogo;
