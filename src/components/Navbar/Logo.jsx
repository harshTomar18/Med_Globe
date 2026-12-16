import React from 'react';

export default function Logo({
  width = 210,
  height = 45.1,
  angle = 0,
  opacity = 1
}) {
  return (
    <div
      className="logo-brand-wrapper"
      style={{
        width: `${width}px`,
        height: `${height}px`,
        transform: `rotate(${angle}deg)`,
        opacity: opacity,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-start',
        userSelect: 'none',
        flexShrink: 0
      }}
    >
      <img
        src="/Medglobe-LOGO.png"
        alt="Med Globe Healthcare Solutions"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          display: 'block'
        }}
      />
    </div>
  );
}
