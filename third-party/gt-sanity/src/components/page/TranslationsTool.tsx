import React, { lazy, Suspense } from 'react';

const LazyTranslationsToolView = lazy(() => import('./TranslationsToolView'));

const TranslationsTool: React.FC = () => {
  return (
    <Suspense fallback={null}>
      <LazyTranslationsToolView />
    </Suspense>
  );
};

export default TranslationsTool;
