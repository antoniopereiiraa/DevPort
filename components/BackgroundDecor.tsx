import React from 'react';

const BackgroundDecor: React.FC = () => {
  return (
    <div className="mesh-bg" aria-hidden="true">
      {/* Blobs sutis no tema claro */}
      <div className="blob blob-1 dark:hidden" />
      <div className="blob blob-2 dark:hidden" />
      <div className="blob blob-3 dark:hidden" />

      {/* Grade de pontos sutil */}
      <div
        className="absolute inset-0 opacity-[0.025] dark:opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }}
      />
    </div>
  );
};

export default BackgroundDecor;
