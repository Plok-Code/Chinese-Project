'use client';

import { ReactNode, useEffect } from 'react';
import '@/lib/i18n';

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  useEffect(() => {
    // Initialize i18n on client side
  }, []);

  return (
    <>
      {children}
    </>
  );
}