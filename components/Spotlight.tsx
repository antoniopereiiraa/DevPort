import React from 'react';

const Spotlight: React.FC = () => {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute -top-24 left-1/4 h-[38vh] w-[38vh] rounded-full bg-violet-500/[0.04] blur-[120px] dark:bg-violet-500/[0.06]" />
      <div className="absolute bottom-0 right-1/5 h-[42vh] w-[42vh] rounded-full bg-indigo-500/[0.04] blur-[140px] dark:bg-indigo-500/[0.05]" />
    </div>
  );
};

export default Spotlight;
