'use client';

import { useState, useEffect } from 'react';
import { Banner320x50, Banner728x90 } from '@/components/ads';

function ResponsiveBanner() {
  const [isMobile, setIsMobile] = useState<boolean | null>(null);

  useEffect(() => {
    const mql = window.matchMedia('(max-width: 767px)');
    setIsMobile(mql.matches);

    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);

  if (isMobile === null) return null;

  return (
    <div>
      <div className="text-center text-[10px] text-gray-400 mb-1">Advertisement</div>
      {isMobile ? <Banner320x50 /> : <Banner728x90 />}
    </div>
  );
}

export default ResponsiveBanner;
