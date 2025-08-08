'use client';

import { useEffect } from 'react';

export default function ThemeLoader() {
  useEffect(() => {
    // @ts-ignore
      import('../styles/primereact-theme/themes/mytheme/theme.scss');
  }, []);

  return null;
}
