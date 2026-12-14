import React, { useState } from 'react';

interface AvatarProps {
  src?: string;
  name: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_MAP = {
  xs: 'h-6 w-6 text-[10px]',
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-14 w-14 text-base',
  xl: 'h-20 w-20 text-xl',
};

export const Avatar: React.FC<AvatarProps> = ({ src, name, size = 'sm', className = '' }) => {
  const [failed, setFailed] = useState(false);

  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={name}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`${SIZE_MAP[size]} rounded-full object-cover shrink-0 bg-[#eff2f7] dark:bg-[#32394e] ${className}`}
      />
    );
  }

  return (
    <span
      aria-label={name}
      className={`${SIZE_MAP[size]} inline-flex items-center justify-center rounded-full bg-[#556ee6]/15 font-semibold text-[#556ee6] shrink-0 select-none ${className}`}
    >
      {initials || 'U'}
    </span>
  );
};
