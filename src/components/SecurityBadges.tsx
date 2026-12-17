import React from 'react';

export const LicensingSeal: React.FC<{ className?: string }> = ({
  className = 'w-16 h-16',
}) => {
  return (
    <svg
      viewBox="0 0 84 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="80" height="80" fill="#0D4423" stroke="#B58B2A" strokeWidth="4" />
      <rect x="10" y="10" width="64" height="64" fill="#FFFFFF" stroke="#0D4423" strokeWidth="2" />
      <path
        d="M42 20L56 26V40C56 50.5 49.8 59.4 42 63C34.2 59.4 28 50.5 28 40V26L42 20Z"
        fill="#0D4423"
      />
      <path
        d="M36 41L40.5 45.5L49 36.5"
        stroke="#B58B2A"
        strokeWidth="3.5"
        strokeLinecap="square"
      />
    </svg>
  );
};
