'use client';

import { useEffect, useRef } from 'react';

interface AdsterraBannerProps {
  adKey: string;
  width: number;
  height: number;
}

export default function AdsterraBanner({ adKey, width, height }: AdsterraBannerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Clear previous ad if any to prevent duplicates during HMR or re-renders
    containerRef.current.innerHTML = '';

    const invokeScript = document.createElement('script');
    invokeScript.type = 'text/javascript';
    invokeScript.src = `https://www.highperformanceformat.com/${adKey}/invoke.js`;
    invokeScript.async = true;
    
    // We inject atOptions into window before loading invoke.js
    // Adsterra invoke.js expects this globally
    const scriptText = document.createElement('script');
    scriptText.type = 'text/javascript';
    scriptText.text = `
      window.atOptions = {
        'key' : '${adKey}',
        'format' : 'iframe',
        'height' : ${height},
        'width' : ${width},
        'params' : {}
      };
    `;

    containerRef.current.appendChild(scriptText);
    containerRef.current.appendChild(invokeScript);

    return () => {
        if (containerRef.current) {
            containerRef.current.innerHTML = '';
        }
    };
  }, [adKey, width, height]);

  return (
    <div className="flex justify-center my-8 w-full overflow-hidden">
      <div ref={containerRef} />
    </div>
  );
}
