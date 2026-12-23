import React from 'react';

export default function BrandLogo({ size = 'md', darkText = false }) {
  const iconSize = size === 'lg' ? 36 : size === 'sm' ? 26 : 32;
  const fontSize = size === 'lg' ? '1.6rem' : size === 'sm' ? '1.15rem' : '1.38rem';

  return (
    <span className="brand-logo" style={{ fontSize, color: darkText ? '#111827' : '#FFFFFF' }}>
      <span className="brand-pin" style={{ width: iconSize, height: iconSize * 1.15 }}>
        <svg viewBox="0 0 36 42" fill="none" style={{ width: '100%', height: '100%' }}>
          <path
            d="M18 0C8.05887 0 0 8.05887 0 18C0 29.25 18 42 18 42C18 42 36 29.25 36 18C36 8.05887 27.9411 0 18 0Z"
            fill="#E02424"
          />
          <path
            d="M14.2 10.5V16.2C14.2 17.5 15.1 18.6 16.4 18.9V26.5C16.4 27.2 17 27.8 17.7 27.8H18.3C19 27.8 19.6 27.2 19.6 26.5V18.9C20.9 18.6 21.8 17.5 21.8 16.2V10.5H20.3V15.3H18.8V10.5H17.2V15.3H15.7V10.5H14.2Z"
            fill="#FFFFFF"
          />
        </svg>
      </span>
      <span className="brand-text">LocalEats</span>
    </span>
  );
}
